import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const SocialLogin = () => {
    return (
        <div>
            <h1 className='font-bold '>Login With</h1>
            <div className='space-y-3 py-3'>
                <button className='btn btn-outline btn-secondary w-full'><FcGoogle size={24}></FcGoogle> Login with Google</button>
                <button className='btn w-full btn-outline btn-primary'><FaGithub size={24}></FaGithub> Login with Github</button>
            </div>
        </div>
    );
};

export default SocialLogin;