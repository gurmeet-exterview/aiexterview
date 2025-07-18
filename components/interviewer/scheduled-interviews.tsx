"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Participant {
  name: string;
  image: string;
}

interface Interview {
  _id: string;
  fullName: string;
  role: string;
  dateAndTime: string;
  interviewerName: string;
  candidateInterviewLink: string;
  interviewerInterviewLink: string;
  participants?: Participant[];
}

const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

export function ScheduledInterviews() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const loadInterviews = async () => {
      try {
      } catch (err) {
        console.error(err);
        setError("Failed to load interviews");
      }
    };
    loadInterviews();
  }, []);

  const daysInWeek = Array.from({ length: 7 }, (_, i) => {
    const tempDate = new Date(currentDate);
    tempDate.setDate(currentDate.getDate() - currentDate.getDay() + i);
    return tempDate;
  });

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <Card className="h-full overflow-y-auto shadow-md rounded-2xl border border-gray-100">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Scheduled Interviews</CardTitle>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-7 gap-1 mb-6 border-left border-primary-foreground">
          {daysInWeek.map((date, i) => {
            const isToday = date.toDateString() === currentDate.toDateString();
            return (
              <div key={i} className="flex flex-col items-center">
                <span className="text-xs text-muted-foreground mb-1">{weekDays[i]}</span>
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs ${isToday ? "bg-primary text-primary-foreground" : ""
                    }`}
                >
                  {date.getDate()}
                </div>
              </div>
            );
          })}
        </div>

        <div className="">
          {interviews.length > 0 ? (
            interviews.map((interview, index) => (
              <div
                key={interview._id}
                className="shadow-md rounded-2xl border border-gray-200 mb-4"
              >
                <div className="mb-3 px-4 py-2">
                  <h4 className="text-base font-semibold text-black-900">
                    {interview.fullName} - {interview.role}
                  </h4>
                  <p className="text-xs text-gray-500">
                    Interviewer: {interview.interviewerName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(interview.dateAndTime).toLocaleString()}
                  </p>
                </div>
                <div className="px-3 py-2 bg-gray-200 rounded-bl-xl rounded-br-xl">
                  <div className="flex items-center justify-between">
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-[20px] text-xs px-3"
                      asChild
                    >
                      <a
                        href={interview.interviewerInterviewLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Go to call
                      </a>
                    </Button>
                    <div className="flex space-x-2">
                      {interview.participants?.map((participant, i) => (
                        <Avatar
                          key={i}
                          className="h-7 w-7 border-2 border-white shadow-sm"
                        >
                          <AvatarImage
                            src={participant.image}
                            alt={participant.name}
                          />
                          <AvatarFallback>
                            {participant.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="shadow-md rounded-2xl border border-gray-100 text-center py-10">
              <h4 className="text-base font-semibold text-gray-700">
                No upcoming interviews
              </h4>
              <p className="text-sm text-gray-500 mt-1">
                You're all caught up for now.
              </p>
            </div>
          )}
        </div>


      </CardContent>
    </Card>
  );
}