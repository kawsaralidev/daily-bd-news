import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center bg-base-200 gap-5 p-2'>
            <h1 className='text-base-100 bg-secondary px-3 py-2'>Latest</h1>
            <Marquee className='gap-5' pauseOnHover={true} speed={50}>
                <p className='font-semibold'>Dolor sit amet consectetur adipisicing elit. Molestias blanditiis, dolorem cupiditate enim odio quibusdam?</p>
                <p className='font-semibold'>Dolor sit amet consectetur adipisicing elit. Molestias blanditiis, dolorem cupiditate enim odio quibusdam?</p>
            </Marquee>
        </div>
    );
};

export default LatestNews;