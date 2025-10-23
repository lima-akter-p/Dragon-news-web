import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';
import LatestNews from '../Components/LatestNews/LatestNews';
import Navber from '../Components/Navber';
import LeftAside from '../Components/HomeLayout/LeftAside';
import RightAside from '../Components/HomeLayout/RightAside';

const HomeLayouts = () => {
    return (
        <div>
            <Header></Header>
            <section className='w-11/12 mx-auto my-5'>
                <LatestNews></LatestNews>
            </section>
            <nav className='w-11/12 mx-auto my-5'>
                <Navber></Navber>
            </nav>
            <main className='w-11/12 mx-auto my-5  grid grid-cols-12'>
                <aside className='col-span-3'>
                    <LeftAside></LeftAside>
                </aside>
               
                <section className='main col-span-6'>
                     <Outlet></Outlet>

                </section>
                <aside className='col-span-3'>
                   
                    <RightAside></RightAside>
                </aside>
               
              

            </main>
            
        </div>
    );
};

export default HomeLayouts;