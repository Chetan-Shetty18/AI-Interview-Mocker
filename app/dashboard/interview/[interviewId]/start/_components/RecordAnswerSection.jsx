"use client"
import React, { useEffect, useState } from 'react'
import Webcam from 'react-webcam'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
//import useSpeechToText from 'react-hook-speech-to-text';
import { Mic, StopCircle } from 'lucide-react'
import { toast } from 'sonner'
import { chatSession } from '@/utils/GeminiAIModal'
import moment from 'moment'
import { useUser } from "@clerk/nextjs";
import { UserAnswer } from '@/utils/schema';
import { db } from '@/utils/db'
const useSpeechToText =
  typeof window !== "undefined"
    ? require("react-hook-speech-to-text").default
    : () => ({});




function RecordAnswerSection({mockInterviewQuestion,activeQuestionIndex,interviewData,setIsAnswered,userAnswer,setUserAnswer}) {
    const {user}=useUser();
    const [loading,setLoading]=useState(false);
    const {
    error,
    interimResult,
    isRecording,
    results,
    startSpeechToText,
    stopSpeechToText,
    setResults
  } = useSpeechToText({
    continuous: true,
    useLegacyResults: false
  });

  useEffect(() => {
    const transcript = results.map(result => result.transcript).join(' ');
    setUserAnswer(transcript);
  }, [results]);

  useEffect(() => {
    if (!isRecording && userAnswer.length > 0) {
      if (userAnswer.length < 10) {
        setLoading(false);
        toast('Error: Answer is too short. Please record a more detailed answer.');
        return;
      }
      UpdateUserAnswer();
    }
  }, [isRecording]);




    const StartStopRecording=async()=>{
      if(isRecording)
      {
        stopSpeechToText();
      }
      else{
        setUserAnswer(''); // Clear previous answer
        setResults([]); // Clear previous results
        startSpeechToText();
      }
    }

    const UpdateUserAnswer=async()=>{
        if (!interviewData?.mockId) return; 
        console.log(userAnswer)
        setLoading(true);
        const feedbackPrompt="Question:"+mockInterviewQuestion[activeQuestionIndex]?.question+
        ", User Answer:"+userAnswer+",Depends on question and user answe for given interview question "+
        " Please give us rating for answer and feedback as area of improvement if any "+
        "in just 3 to 5 lines to improve it in JSON format with rating field and feedback field";

        const result = await chatSession(feedbackPrompt);

        const mockJsonResp=result.replace(/```json/g, "").replace(/```/g, "").trim();
        console.log(mockJsonResp);
        const JsonFeedbackResp=JSON.parse(mockJsonResp);

        const resp=await db.insert(UserAnswer)
        .values({
          mockIdRef:interviewData?.mockId,
          question:mockInterviewQuestion[activeQuestionIndex]?.question,
          correctAns:mockInterviewQuestion[activeQuestionIndex]?.answer,
          userAns:userAnswer,
          feedback:JsonFeedbackResp?.feedback,
          rating:JsonFeedbackResp?.rating,
          userEmail:user?.primaryEmailAddress?.emailAddress,
          createdAt:moment().format('DD-MM-yyyy')
        })
        if(resp)
        {
          toast('User Answer recorded sucessfully');
          setIsAnswered(true);
          setUserAnswer('');
          setResults([]);
        }
        setResults([]);
        setLoading(false);

    }

  return (
<div className='flex items-center justify-center flex-col w-full'>
      <div className='relative flex flex-col mt-20 justify-center items-center bg-black rounded-lg p-5 w-full max-w-xl'>
        
        <Image
          src="/webcam2.png"
          width={200}
          height={200}
          alt="Webcam placeholder"
          className="absolute"
        />

        <Webcam
          mirrored={true}
          style={{
            height: 300,
            width: '100%',
            zIndex: 10,
          }}
        />
      </div>

  <Button 
  disabled={loading}
  variant="outline" className="my-10"
  onClick={StartStopRecording}
  >
    {isRecording?
    <h2 className='text-red-600 animate-pulse flex gap-2 items-center'>
      <StopCircle/> Stop Recording
    </h2>
    :
    <h2 className='text-purple-600 flex gap-2 items-center'>
        <Mic/> Record Answer</h2>}</Button>


</div>

  )
}

export default RecordAnswerSection
