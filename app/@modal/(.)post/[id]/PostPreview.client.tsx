'use client';

import { useQuery } from '@tanstack/react-query';
import Modal from '@/components/Modal/Modal';
import { fetchPostById, fetchUserById } from '@/lib/api';
import { useParams, useRouter } from 'next/navigation';

import css from './PostPreview.module.css';
import { useEffect, useState } from 'react';
import { User } from '@/types/user';

export default function PostPreviewClient() {
  const { id } = useParams<{ id: string }>();
    const parsedId = Number(id);
    const router = useRouter();
  
    const { data: post, isLoading, error } = useQuery({
      queryKey: ['post', parsedId],
      queryFn: () => fetchPostById(parsedId),
      refetchOnMount: false,
    })
  
    const [user, setUser] = useState<User | null>(null);
  
    const handleClickBack = () => {
      router.push(`/`);
    };
  
    useEffect(() => {
      if (!post) {
        return
      }
      const fn = async () => {
        const response = await fetchUserById(post?.userId);
  
        setUser(response);
      };
      fn();
    }, [post]);
  
    if (isLoading) {
      return <p>Loading...</p>
    }
    if (error || !post) {
      return <p>Error</p>
    }
  
  return (
    <Modal>
      <button onClick={handleClickBack} className={css.backBtn}>← Back</button>
      <div className={css.post}>
        <div className={css.wrapper}>
          <div className={css.header}>
            <h2>{post.title}</h2>
          </div>

          <p className={css.content}>{post.body}</p>
        </div>
        <p className={css.user}>{user?.name}</p>
      </div>
    </Modal>
  );
}
