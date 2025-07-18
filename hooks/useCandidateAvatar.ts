import { useEffect } from 'react';
import { getS3Url } from '@/graphql/query/getS3Url.query';

export function useCandidateAvatar(data: any, setData: (d: any) => void) {
    useEffect(() => {
        async function fetchAvatars() {
            if (data.candidate?.avatar && !data.candidate.avatar.startsWith('http')) {
                const res1 = await getS3Url({ Key: 'Organization', folderName: 'candidates', fileName: data.candidate.avatar });
                data.candidate.avatar = res1.s3Url;
                const res2 = await getS3Url({ Key: 'Organization', folderName: 'InterViewerProfile', fileName: data.interviewer.avatar });
                data.interviewer.avatar = res2.s3Url;
                setData({ ...data });
            }
        }
        fetchAvatars();
    }, [data, setData]);
}
