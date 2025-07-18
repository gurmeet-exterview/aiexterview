import { useCallback, useEffect, useState } from 'react';
import { Constants, useMeeting, useTranscription } from '@videosdk.live/react-sdk';
import { recordConfig, transcriptionConfig } from '@/config/videoSdkConfig';
import { updateTranscription } from '@/graphql/fetchQueries/updateTranscription';
export type TranscriptLine = {
    participantId: string
    participantName: string
    text: string
    timestamp: string
}
export function useRecordingAndTranscription(
    data: any,
    setLoader: (loading: boolean) => void,
    startTimer: () => void,
    pauseTimer: () => void,
    fetchTranscription: () => Promise<void>
) {
    const [transcriptData, setTranscriptData] = useState<TranscriptLine[]>([])
    const [recordingId, setRecordingId] = useState('');
    const [transcriptionId, setTranscriptionId] = useState('');
    const { leave, join, end, isRecording } = useMeeting({
        onRecordingStateChanged,
        onMeetingJoined: () => {
            // start recording & transcription automatically
            // startRecording();
            // startTimer();
        },
    });

    const meeting = useMeeting();
    if (!meeting) {
        throw new Error("`useMeeting` must be called inside <MeetingProvider>!");
    }

    const transcription = useTranscription({
        onTranscriptionStateChanged,
        onTranscriptionText,
    });

    if (!transcription) {
        throw new Error("`useTranscription` must be called inside <MeetingProvider>!");
    }
    
    const { startTranscription, stopTranscription } = transcription;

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

    useEffect(() => {
        if(transcriptData.length === 0) return;
        const tData = {
            uId: data.candidate.uId,
            candidateId: data.candidate.uId,
            segment: {
                startTime: "00:00:00.000",
                endTime: transcriptData[transcriptData.length - 1].timestamp,
                speaker: transcriptData[transcriptData.length - 1].participantName,
                text: transcriptData[transcriptData.length - 1].text
            }
        };
        console.log(tData, 'tData');
        updateTranscription(tData);
    }, [transcriptData]);

    function onTranscriptionText(data: any) {
        let { participantId, participantName, text, timestamp, type } = data;
        console.log(`${participantName}: ${text} ${timestamp} ${type}`);
        if (type === "fullSentence") {
            setTranscriptData(prev => [...prev, data])
        }
    }

    const startRecording = useCallback(async (authToken?: string, roomId?: string) => {
        setLoader(true);
        console.log("Auth Token", authToken); 
        console.log("Room ID", roomId);
        try {
            const res = await fetch('https://api.videosdk.live/v2/recordings/start', {
                method: 'POST',
                headers: { Authorization: authToken ||  data.authToken, 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...recordConfig, roomId: roomId || data.roomId, transcription: transcriptionConfig }),
            });
            console.log(transcriptionConfig);
            if (res.ok) {
                startTranscription(transcriptionConfig);
            }

        } finally {
            setLoader(false);
        }
    }, [data, setLoader, startTranscription]);

    function onRecordingStateChanged(data: any) {
        const { status, id } = data;
        setRecordingId(id);
        if (status === Constants.recordingEvents.RECORDING_STARTING) {
          console.log('Meeting recording is starting');
        } else if (status === Constants.recordingEvents.RECORDING_STARTED) {
            startTimer();
          console.log('Meeting recording is started');
        } else if (status === Constants.recordingEvents.RECORDING_STOPPING) {
          console.log('Meeting recording is stopping');
        } else if (status === Constants.recordingEvents.RECORDING_STOPPED) {
          console.log('Meeting recording is stopped');
        } else {
          //
        }
    }

    const stopRecording = useCallback(async () => {
        setLoader(true);
        try {
            await fetch('https://api.videosdk.live/v2/recordings/end', {
                method: 'POST',
                headers: { Authorization: data.authToken, 'Content-Type': 'application/json' },
                body: JSON.stringify({ roomId: data.roomId }),
            });
            stopTranscription();
            if (isRecording) pauseTimer();
            end();
            await fetchTranscription();
        } finally {
            setLoader(false);
        }
    }, [data, setLoader, stopTranscription, pauseTimer, end, fetchTranscription]);

    return { join, leave, startRecording, stopRecording, transcriptData, recordingId, transcriptionId };
}
