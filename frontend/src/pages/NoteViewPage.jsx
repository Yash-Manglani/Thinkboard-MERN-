import axios from 'axios';
import { LoaderIcon, Trash2Icon } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import toast from "react-hot-toast"
import { Link, useParams } from 'react-router';
import api from '../lib/axios';

const NoteViewPage = () => {

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  const {id} = useParams();

  console.log({id});
  

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        
        setNote(res.data);


      } catch (error) {
        toast.error("Failed to fetch note");
      }
      finally{
        setLoading(false);
      }
    } 

    fetchNote();


  }, [id])


  if(loading){
    return (
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
        <LoaderIcon className='animate-spin size-10'/>
      </div>
    ) 
  }



  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto max-h-full">
          <div className="card bg-base-100 ">
            <div className="card-body">
              <div className="mb-10 justify-center">
                <span className='text-5xl font-bold text-red-400'>
                  - {note.title}
                </span>
              </div>

              <div className="mb-4">
                <span className='break-words text-xl'>
                  {note.content}
                </span>
              </div>

              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NoteViewPage