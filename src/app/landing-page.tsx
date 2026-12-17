"use client";

import { Nav } from "./comp/nav";
import { CardLanding } from "./comp/card-landing";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/src/ScrollTrigger";
import { SplitText } from "gsap/src/all";

export function LandingPage () {

    // Animation Gsap

    gsap.registerPlugin(SplitText);
    gsap.registerPlugin(ScrollTrigger);

    useGSAP(() => {

        let tl1 = gsap.timeline();
        let tl2 = gsap.timeline({
            scrollTrigger : {
                // markers : true,
                trigger : '#box-2'
            }
        });
        let tl3 = gsap.timeline({
            scrollTrigger: {
                trigger : '#box-4',
                // markers : true
            }
        });
        let tl4 = gsap.timeline({
            scrollTrigger : {
                trigger : '#teks-3'
            }
        });

        let teks1 = SplitText.create('#teks-1', {type : 'lines'})
        let teks2 = SplitText.create('#teks-3', {type: 'lines'})

        tl1.from(teks1.lines , {
            y : 100,
            opacity : 0,
            duration : 1,
            ease : 'power4.out',
            stagger : 0.2
        });

        tl1.from('#box-1', {
            y : 100,
            opacity : 0,
            duration : 1,
            ease : 'power4.out'
        }, "-=0.75");

        tl2.from('#box-2', {
            x : -1000,
            duration : 1,
            ease : 'power3.out'
        }, 0)
        tl2.from('#box-3', {
            x : 1000,
            duration : 1,
            ease : 'power3.out'
        }, 0)

        tl3.from('#box-4',{
            opacity : 0,
            duration : 0.75,
            y: 200,
            ease : 'power3.out',
            stagger : 0.2
        });

        tl3.from('#box-5', {
            opacity : 0,
            duration : 1,
            y: 500,
            ease : 'power4.out',
            stagger : {
                amount: 0.2,
                from : 'random'
            }
        }, '-=0.75')

        tl4.from(teks2.lines, {
            y : 100,
            opacity : 0,
            duration : 1,
            ease : 'power4.out',
            stagger : 0.2
        })

        tl4.from('#box-6', {
            y : 100,
            opacity : 0,
            duration : 1,
            ease : 'power4.out'
        },'-=0.75')
    });

    return (
        <>
          <div className="overflow-x-hidden">
                <div className="flex flex-col w-full h-screen pt-2 font-semibold pb-10">
                    <Nav/>
                    <div className="w-full h-full flex items-center justify-center text-center flex-col gap-3">
                        <div className="flex flex-col items-center justify-center leading-20 text-[60px]" id="teks-1">
                            <p>Pergi kemanapun dengan</p>
                            <p className="decoration-dotted underline bg-gradient-to-r from-[#18FF18] to-[#064006] bg-clip-text text-transparent">sekali klik!</p>
                        </div>
                        <div className="bg-[#18FF18] px-5 py-2 shadow-md/25 rounded-[30px] hover:cursor-pointer" id="box-1">Coba menggunakan Car Track</div>
                    </div>
                </div>

                <div className="flex flex-row w-full h-screen">
                    <div className="flex justify-center items-center pl-50 h-full">
                        <img src="/img/taxi_svgrepo.com.png" alt="" className="object-contain w-150" id="box-2" />
                    </div>
                    <div className="w-full h-full flex items-center justify-center px-30" id="box-3">
                        <p className="text-[25px]">Temukan cara baru untuk bepergian dengan lebih mudah dan cepat. Dengan <span className="bg-gradient-to-r from-[#18FF18] to-[#064006] bg-clip-text text-transparent"> satu aplikasi </span> , Anda dapat menjangkau berbagai tujuan tanpa perlu khawatir tentang perjalanan.</p>
                    </div>
                </div>

                <div className="w-full h-screen relative">
                    <img src="img/mobile-phone_svgrepo.com.png" alt="" className="object-contain size-150 absolute -bottom-10 right-1" />
                    <img src="img/click_svgrepo.com.png" alt="" className="object-contain size-50 absolute bottom-20 right-30 z-1" />
                    <div className="w-145 h-85 bg-[#18FF18] rounded-[50px] shadow-lg/25 absolute top-20 left-55 flex justify-center items-center px-10 font-medium text-[20px]">
                        <p>Pesan layanan dengan mudah hanya melalui satu sentuhan. Di mana pun Anda berada, kebutuhan perjalanan dapat diakses dengan cepat dan praktis.</p>
                    </div>
                </div>

                <div className="w-full h-screen flex flex-col items-center">
                    <img src="img/world_svgrepo.com.png" alt="" className="object-contain w-15" id="box-4"/>
                    <p className="font-bold text-[45px]" id="box-4">Jelajahi <span className="bg-gradient-to-r from-[#18FF18] to-[#064006] bg-clip-text text-transparent">Dunia</span>, Ke Mana Pun Tujuan <span className="bg-gradient-to-r from-[#18FF18] to-[#064006] bg-clip-text text-transparent">Anda</span>.</p>
                    <div className="w-full h-full">
                        <div className="w-full h-full relative mt-5 flex items-center justify-center"id="box-5">
                            <img src="img/pngegg.png" alt="" className="w-[70%] h-full object-cover object-top" id="box-5"/>
                            <CardLanding text="Jepang" image="img/david-edelstein-N4DbvTUDikw-unsplash.jpg" align="center" position="top-10 left-40" id="box-5"/>
                            <CardLanding text="Cina" image="img/sergio-kian-srVxnUFakbI-unsplash.jpg" align="center" position="bottom-40 left-10" id="box-5"/>
                            <CardLanding text="Inggris" image="img/lucas-davies-iP8ElEhqHeY-unsplash.jpg" align="center" position="top-10 right-40" id="box-5"/>
                            <CardLanding text="Prancis" image="img/chris-karidis-nnzkZNYWHaU-unsplash.jpg" align="center" position="bottom-30 right-5" id="box-5"/>
                        </div>
                    </div>
                </div>

                <div className="w-full h-screen mt-50 flex items-center flex-col">
                    <img src="img/contacts_svgrepo.com.png" alt="" className="size-20" />
                    <p className="font-bold text-[45px]">Apa Kata Mereka</p>
                    <div className="size-full flex flex-row items-center justify-center gap-5 pb-30">
                        <div className="bg-[#18FF18] w-[25%] h-[60%] rounded-[20px] relative flex flex-col shadow-lg/25 items-center py-15 gap-3 px-10">
                            <div className="size-25 bg-white rounded-[50%] overflow-hidden flex justify-center items-center shadow-xl/25 absolute -top-15">
                                <img src="img/smiling-young-man-glasses.png" alt="" className="size-[90%] object-cover object-top mt-2" />
                            </div>

                            <p className="font-bold text-[20px]">Mas Tarni</p>

                            <p className="font-regular text-[17px]">" Aplikasi ini sangat bagus. Jadinya saya gak perlu repot buka banyak aplikasi untuk kemana saja ⭐. "</p>
                        </div>
                        <div className="bg-[#18FF18] w-[25%] h-[60%] rounded-[20px] relative flex flex-col shadow-lg/25 items-center py-15 gap-3 px-10">
                            <img src="img/download.jpg" alt="" className="size-25 rounded-[50%] absolute -top-13 shadow-xl/25" />

                            <p className="font-bold text-[20px]">Bang Blok</p>

                            <p className="font-regular text-[17px]">" Sangat membantu untuk perjalanan! Semua kebutuhan mulai dari transportasi sampai penginapan tersedia dalam satu aplikasi. Praktis dan mudah digunakan!😌 "</p>
                        </div>
                        <div className="bg-[#18FF18] w-[25%] h-[60%] rounded-[20px] relative flex flex-col shadow-lg/25 items-center py-15 gap-3 px-10">
                            <img src="img/download (1).jpg" alt="" className="size-25 rounded-[50%] absolute -top-13 shadow-xl/25 object-cover" />

                            <p className="font-bold text-[20px]">Kenn</p>

                            <p className="font-regular text-[17px]">" Aplikasinya praktis banget! Bisa pesan tiket pesawat, hotel, dan mobil dalam satu tempat. Jadi lebih mudah merencanakan perjalanan tanpa harus buka banyak aplikasi 🤩. "</p>
                        </div>
                    </div>
                </div>

                <div className="h-screen w-full flex flex-col items-center justify-center gap-5">
                        <p className="text-[55px] font-bold text-center leading-18" id="teks-3">Ayo, pergi ke mana pun  <br />dengan mudah dan cepat!</p>

                        <div className="bg-[#18FF18] px-7 py-2 text-[20px] font-bold rounded-[30px] shadow-lg/25 hover:cursor-pointer" id="box-6">Coba Sekarang</div>
                </div>

                <div className="w-full h-65 bg-[#15E615] flex flex-col">
                    <div className="w-full h-full px-5 flex flex-col text-[25px] font-bold py-10 gap-5">
                        <p>Log In</p>
                        <p>Sign In</p>
                        <p>About Us</p>
                    </div>
                    <div className="w-full h-10 flex justify-center items-center text-[18px] font-semibold">Car-Track™</div>
                </div>
          </div>
        </>
    )
}