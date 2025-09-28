import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header/Header';
import LatestNews from '../LatestNews/LatestNews';
import Navbar from '../Components/Navbar/Navbar';
import LeftAside from '../Components/LeftAside/LeftAside';
import RightAside from '../Components/RightAside/RightAside';

const HomeLayout = () => {
  return (
    <div>
      <header>
        <Header></Header>

        <section className="w-11/12 mx-auto">
          <LatestNews></LatestNews>
        </section>
        <section className="w-11/12 mx-auto">
          <nav>
            <Navbar></Navbar>
          </nav>
        </section>
      </header>
      <main className='w-11/12 mx-auto my-3 grid grid-cols-12'>
        <aside className='col-span-3 sticky top-0 h-fit'>
          <LeftAside></LeftAside>
        </aside>
        <section className="main mx-4 col-span-6">
          <Outlet></Outlet>
        </section>
       <aside className='col-span-3 sticky top-0 h-fit'>
        <RightAside></RightAside>
       </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
