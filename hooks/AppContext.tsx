import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { updateInterview } from '@/graphql/mutations/updateInterview';
import { getS3Url } from '@/graphql/query/getS3Url.query';
import { Constants, useMeeting, useTranscription } from '@videosdk.live/react-sdk';
import { Participant as ParticipantVideo } from '@videosdk.live/react-sdk/dist/types/participant';
import { delay, partition, take } from 'lodash-es';
import { useStopwatch } from 'react-timer-hook';
import Swal, { SweetAlertResult } from 'sweetalert2';

import {
  AspectRatio,
  // DEFAULT_PARTICIPANTS,
  // generateParticipant,
  MAX_ONSCREEN_PARTICIPANTS,
} from './utils';
import { updateInterviews } from '@/graphql/fetchQueries/updateInterviewDetails';

export const UserCircleIcon = '/assets/UserCircleIcon.svg';

export type Participant = {
  id: string;
  fullName: string;
  firstName: string;
  isOnscreen: boolean;
  // primarily for entry/exit animations, but in real world app could have other uses
  loaded: boolean;
  participant: ParticipantVideo;
};

export type AppState = {
  totalParticipants: number;
  participants: Array<Participant>;
  onScreenParticipants: Array<Participant>;
  addParticipant: (participant: Participant) => void;
  removeParticipant: (id: Participant['id']) => void;
  clearParticipants: () => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (ar: AspectRatio) => void;
  setInterviewData: (data: any) => void;
  data: any;
  duration: any;
  startTimer: () => void;
  leaveCall: () => void;
  updateInterviewDetails: (status?: string, reason?: string | null) => void;
  joined: string;
  meetingStart: (authToken?: string, roomId?: string) => void;
  recordingId: string;
  transcriptionId: string;
  joinMeeting: () => void;
  loader: boolean;
  showAlert: (message: string) => void;
  startRecording: () => void;
  stopRecording: () => void;
};

const defaultState: AppState = {
  totalParticipants: 0,
  participants: [],
  onScreenParticipants: [],
  addParticipant: () => {},
  removeParticipant: () => {},
  aspectRatio: AspectRatio.SixteenNine,
  setAspectRatio: () => {},
  setInterviewData: (data: any) => {},
  data: null,
  clearParticipants: () => {},
  duration: '00:00:00',
  startTimer: () => {},
  leaveCall: () => {},
  updateInterviewDetails: () => {},
  joined: '',
  meetingStart: () => {},
  recordingId: '',
  transcriptionId: '',
  joinMeeting: () => {},
  loader: false,
  showAlert: () => {},
  startRecording: () => {},
  stopRecording: () => {}
};

export const AppContext = createContext(defaultState);

export function AppContextWrapper({ children }: { children: React.ReactNode }) {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [aspectRatio, setAspectRatio] = useState(AspectRatio.SixteenNine);
  const [data, setData] = useState<any>({});
  const [recordingId, setRecordingId] = useState<any>(null);
  const [transcriptionId, setTranscriptionId] = useState<any>(null);
  const [duration, setDuration] = useState('00:00:00');
  const router = useRouter();
  const [joined, setJoined] = useState<string>('');
  const { seconds, minutes, hours, days, isRunning, start, pause } = useStopwatch();
  const [loader, setLoader] = useState<boolean>(false);
  const searchParams = useSearchParams();
  
  const { leave, join, localParticipant, end, stopRecording, isRecording } = useMeeting({
    //callback for when meeting is joined successfully
    onRecordingStateChanged,
    onMeetingJoined: () => {
      setJoined('JOINED');
      // startTranscription(transcription)
      // console.log("Recording", isRunning);
      // if (isRunning) {
      //   meetingStart();
      // }
    },
    // onMeetingLeft: () => {
    //   pause();
    //   toast.success('Interview ended');
    // },
    // onMeetingStateChanged({ state }) {
    //   switch (state) {
    //     case 'CONNECTED': {
    //       setJoined('CONNECTED');
    //       break;
    //     }
    //     case 'FAILED': {
    //       showAlert('Your connection to the server has been lost. Please try again');
    //       break;
    //     }
    //     case 'CLOSED': {
    //       if (data.type === '0') {
    //         showAlert(
    //           ' Your Interview Completed! Thank you for your time. The recruiter will follow up with you shortly. You may now close this tab.'
    //         );
    //       }
    //       break;
    //     }
    //     default:
    //       null;
    //   }
    // },
  });
  const { startTranscription, stopTranscription } = useTranscription({
    onTranscriptionStateChanged,
    onTranscriptionText
  });
  const joinMeeting = () => {
    if (joined !== 'JOINED') {
      setJoined('JOINING');
      join();
    }
  };

  const config: {
    layout: {
      type: 'GRID' | 'SPOTLIGHT' | 'SIDEBAR';
      priority: 'SPEAKER' | 'PIN';
      gridSize: number;
    };
    orientation: 'landscape' | 'portrait';
    theme: 'DEFAULT' | 'DARK' | 'LIGHT';
    quality: 'low' | 'med' | 'high';
    mode: 'video-and-audio' | 'audio';
  } = {
    // Layout Configuration
    layout: {
      type: 'GRID', // "SPOTLIGHT" | "SIDEBAR",  Default : "GRID"
      priority: 'SPEAKER', // "PIN", Default : "SPEAKER"
      gridSize: 4, // MAX : 4
    },

    // Theme of recording
    theme: 'DARK', //  "LIGHT" | "DEFAULT"

    // `mode` is used to either record video & audio both or only audio.
    mode: 'video-and-audio', // "audio", Default : "video-and-audio"

    // Quality of recording and is only applicable to `video-and-audio` type mode.
    quality: 'high', // "low" | "med",  Default : "med"

    // This mode refers to orientation of recording.
    // landscape : Record the meeting in horizontally
    // portrait : Record the meeting in vertically (Best for mobile view)
    orientation: 'landscape', // "portrait",  Default : "landscape"
  };

  // Post Transcription Configuration
  const transcription = {
    enabled: true, // Enables post transcription
    summary: {
      enabled: true, // Enables summary generation

      // Guides summary generation
      prompt: 'Write summary in sections like Title, Agenda, Speakers, Action Items, Outlines, Notes and Summary',
    },
  };

  const meetingStop = async () => {
    // const response = await getPreSignedS3Url(
    //   {
    //   Key: 'Organization',
    //   folderName: 'Playbacks',
    //   fileName: data.candidateId
    // });
    // if (!response || !response.s3Url) {
    //   throw new Error('Failed to get pre-signed URL');
    // }
    try {
      const options = {
        method: 'POST',
        headers: {
          Authorization: data.authToken,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          roomId: data.roomId,
        }),
      };
      const url = `https://api.videosdk.live/v2/recordings/end`;
      const res = await fetch(url, options);
      const d = await res.text();
    } catch (e) {
      console.log(e);
    }
    // const urltrans= `https://api.videosdk.live/ai/v1/realtime-transcriptions/end`;
    // const responsetrans = await fetch(urltrans, options);
    // const datatrans = await responsetrans.json();
    // console.log(datatrans);
    if (isRunning) {
      pause();
    }
    end();
    stopTranscription();
    fetchTranscription();
  };

  const meetingStart = async (authToken?: string, roomId?: string) => {
    // const response = await getPreSignedS3Url(
    //   {
    //   Key: 'Organization',
    //   folderName: 'Playbacks',
    //   fileName: data.candidateId
    // });
    // if (!response || !response.s3Url) {
    //   throw new Error('Failed to get pre-signed URL');
    // }
    console.log("Meeting Start")
    const options = {
      method: 'POST',
      headers: {
        Authorization: authToken || data.authToken,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...config,
        roomId: roomId || data.roomId,
        // preSignedUrl: response.s3Url,
        transcription,
      }),
    };
    const url = `https://api.videosdk.live/v2/recordings/start`;
    const res = await fetch(url, options);
    const d = await res.text();
    console.log("Recording Start", res)
    startTranscription(transcription);
    // const urltrans= `https://api.videosdk.live/ai/v1/realtime-transcriptions/start`;
    // const responsetrans = await fetch(urltrans, options);
    // const datatrans = await responsetrans.json();
    // console.log(datatrans);
    // setTranscriptionId(datatrans.id)
  };

  const showAlert = (message: string) => {
    Swal.fire({
      confirmButtonText: 'Close',
      timerProgressBar: true,
      icon: 'success',
      confirmButtonColor: '#3a5ef1',
      iconColor: '#3a5ef1',
      allowOutsideClick: false,
      allowEscapeKey: false,
      customClass: {
        confirmButton: 'custom-confirm-button',
        popup: 'custom-popup',
      },
      html: `
      <style>
        .custom-confirm-button {
          background-color: #3a5ef1;
          color: white;
          border-radius: 50px;
          padding: 8px 16px;
          font-weight: bold;
          border: none;
          border: 2px solid #3a5ef1;
          width:174px
        }
          .custom-cancel-button {
            background-color: transparent;
            color:#3a5ef1 ;
            border: 2px solid #3a5ef1;
            border-radius: 50px;
            padding: 8px 16px;
            font-weight: bold;
              width:174px
          }
          .custom-popup {
        border-radius: 24px; /* Apply border-radius to the popup */
      }
      </style>
      <p style="color: #424242; font-weight: 400; font-size: 20px">${message}</p>
      `,
    }).then((value: SweetAlertResult) => {
      if (value.isConfirmed) {
        // <ReportPage candidateDetails={data?.candidate} />
      }
    });
  };

  // useEffect(() => {
  //   if (data.candidate && !data.candidate?.avatar?.startsWith('http')) {
  //     getCandidateImage();
  //   }
  // }, [data]);

  useEffect(() => {
    // if(joined == "")
    if (data !== null && joined === '')
      setTimeout(() => {
        let j = participants.filter((p) => p.participant.displayName === localParticipant.displayName);
        if (j.length > 0) {
          j.forEach((x) => {
            removeParticipant(x.id);
          });
        }
        // joinMeeting();
      }, 2000);
  }, []);

  // useEffect(() => {
  //   if (data !== null && Object.keys(data).length > 0 && joined === 'JOINED' && isRunning && !isRecording) {
  //     meetingStart();
  //   }
  // }, [data, joined, isRunning, isRecording]);

  const getCandidateImage = async () => {
    let response = await getS3Url({
      Key: 'Organization',
      folderName: 'candidates',
      fileName: data?.candidate?.avatar,
    });
    data.candidate.avatar = response?.s3Url;
    response = await getS3Url({
      Key: 'Organization',
      folderName: 'InterViewerProfile',
      fileName: data?.interviewer?.avatar,
    });
    data.interviewer.avatar = response?.s3Url;
    setData({
      ...data,
    });
  };

  const fetchTranscription = async () => {
    const options = {
      method: 'GET',
      headers: {
        Authorization: data.authToken,
        'Content-Type': 'application/json',
      },
    };
    const urltrans = `https://api.videosdk.live/ai/v1/post-transcriptions?roomId=${data.roomId}`;
    const responsetrans = await fetch(urltrans, options);
    const datatrans = await responsetrans.json();
    console.log(datatrans, "Transcription Response");
    if (datatrans?.transcriptions?.length > 0) {
      if (datatrans?.transcriptions?.[0]) {
        setTranscriptionId(datatrans?.transcriptions?.[0]?.id);
      }
    }
  };

  function onRecordingStateChanged(data: any) {
    const { status, id } = data;
    setRecordingId(id);
    if (status === Constants.recordingEvents.RECORDING_STARTING) {
      console.log('Meeting recording is starting');
    } else if (status === Constants.recordingEvents.RECORDING_STARTED) {
      console.log('Meeting recording is started');
    } else if (status === Constants.recordingEvents.RECORDING_STOPPING) {
      console.log('Meeting recording is stopping');
    } else if (status === Constants.recordingEvents.RECORDING_STOPPED) {
      console.log('Meeting recording is stopped');
    } else {
      //
    }
  }

  function onTranscriptionStateChanged(data: any) { 
    const { status, id } = data;
    setTranscriptionId(id);
    if (status === Constants.transcriptionEvents.TRANSCRIPTION_STARTING) {
      console.log('Realtime Transcription is starting', id);
    } else if (status === Constants.transcriptionEvents.TRANSCRIPTION_STARTED) {
      console.log('Realtime Transcription is started', id);
    } else if (status === Constants.transcriptionEvents.TRANSCRIPTION_STOPPING) {
      console.log('Realtime Transcription is stopping', id);
    } else if (status === Constants.transcriptionEvents.TRANSCRIPTION_STOPPED) {
      console.log('Realtime Transcription is stopped', id);
    }
  }

  function onTranscriptionText(data: any) {
    let { participantId, participantName, text, timestamp, type } = data;
    console.log(`${participantName}: ${text} ${timestamp}`);
  }

  const updateInterviewDetails = async (status?: string, reason?: string | null) => {
    setLoader(true);
    const response = await updateInterviews({
      uId: data.candidate.uId,
      interviewDuration: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
      status: status || 'Completed',
      fraudReason: reason || '',
      recordingId,
      transcriptionId,
    });
    if (response) {
      console.log("response", response);
      setLoader(false);
    }
    if (status === 'Rejected') {
      return;
    }
  };

  useEffect(() => {
    
    if(searchParams.has("type")) {
      setData((d: any)=>({
        ...d,
        type: searchParams.get("type"),
      }))
    }
    if(searchParams.has("roomId")) {
      setData((d: any)=>({
        ...d,
        roomId: searchParams.get("roomId"),
      }))
    }
    if(searchParams.has("authToken")) {
      setData((d: any)=>({
        ...d,
        authToken: searchParams.get("authToken"),
      }))
    }
  }, [searchParams])

  const leaveCall = () => {
    if (data.type === '1') {
      meetingStop();
    } else leave();
  };

  const startTimer = () => {
    if (!isRunning) start();
  };

  useEffect(() => {
    if (isRunning) {
      setDuration(
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      );
    }
  }, [seconds]);

  // entry animation for default participants
  useEffect(() => {
    delay(() => {
      setParticipants((current) => {
        return current.map((p) => {
          return {
            ...p,
            loaded: true,
          };
        });
      });
    }, 150);
  }, [setParticipants]);

  // calculate onscreen participants based on participants
  useEffect(() => {
    const [onScreen, offScreen] = partition(participants, (p) => p.isOnscreen === true);

    // if there is already enough onscreen participants, don't do anything
    if (onScreen.length === MAX_ONSCREEN_PARTICIPANTS) {
      return;
    }

    // if there is no offscreen participants, don't do anything
    if (offScreen.length === 0) {
      return;
    }

    // on screen participants to fill
    const FILL_COUNT = MAX_ONSCREEN_PARTICIPANTS - onScreen.length;
    const pendingOnScreenParticipants = take(offScreen, FILL_COUNT);

    setParticipants((currentParticipants) => {
      return currentParticipants.map((participant) => {
        // update on screen status for pending participants
        const is_pending = pendingOnScreenParticipants.find((p) => p.id === participant.id);

        if (is_pending) {
          return {
            ...participant,
            isOnscreen: true,
          };
        }

        return participant;
      });
    });
  }, [participants, setParticipants]);

  // on screen participants
  const onScreenParticipants = useMemo(() => {
    const [onScreen] = partition(participants, (p) => p.isOnscreen === true);

    return onScreen;
  }, [participants]);

  // total participants count
  const totalParticipants = useMemo(() => {
    return participants.length;
  }, [participants]);

  const addParticipant = useCallback(
    (participant: Participant) => {
      // const participant: Participant = generateParticipant()
      // initially participant will be added in not loaded state
      setParticipants((current) => [...current, participant]);
      // setting loading to true for entry animation
      delay(() => {
        setParticipants((current) => {
          return current.map((p) => {
            if (p.id === participant.id) {
              return {
                ...p,
                loaded: true,
              };
            }
            return p;
          });
        });
      }, 150);
    },
    [setParticipants]
  );

  const removeParticipant = useCallback(
    (id: Participant['id']) => {
      // set loaded: false for exit animation
      setParticipants((current) => {
        return current.map((p) => {
          if (p.id === id) {
            return {
              ...p,
              loaded: false,
            };
          }
          return p;
        });
      });

      // and remove the participant after a delay
      delay(() => {
        setParticipants((current) => current.filter((p) => p.id !== id));
      }, 515);
    },
    [setParticipants]
  );

  const setInterviewData = (data: any) => {
    setData(data);
    localStorage.setItem('interview', JSON.stringify(data));
  };

  const clearParticipants = () => {
    setParticipants([]);
  };

  return (
    <AppContext.Provider
      value={{
        participants,
        onScreenParticipants,
        totalParticipants,
        addParticipant,
        removeParticipant,
        aspectRatio,
        setAspectRatio,
        setInterviewData,
        data,
        clearParticipants,
        duration,
        startTimer,
        leaveCall,
        updateInterviewDetails,
        meetingStart,
        joined,
        recordingId,
        transcriptionId,
        joinMeeting,
        loader,
        showAlert,
        startRecording: meetingStart,
        stopRecording: meetingStop,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
