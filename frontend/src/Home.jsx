import { signInWithPopup } from 'firebase/auth';
import React, { useEffect, useRef } from 'react';
import api from '../utils/axios.js';
import { auth, googleProvider } from '../utils/firebase.js';
import gsap from 'gsap';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { setUserData } from './redux/userSlice.js';
const Home = () => {
const dispatch = useDispatch();
  const {userData} = useSelector((state) => state.user);
  console.log("User Data in Home.jsx:", userData);
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }
    );
  }, []);

  const loginhandler = async (token) => {
    
    try {
      const { data } = await api.post('/auth/login', { token });
      // console.log(data);
      dispatch(setUserData(data));
    } catch (error) {
      console.log(error);
    }
  };

  const googlelogin = async () => {
    const data = await signInWithPopup(auth, googleProvider);
    const token = await data.user.getIdToken();
    console.log(token);
    loginhandler(token);
    console.log(data);
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-[#0d0e12] px-4"> {!userData &&
    <main className="flex h-screen w-screen items-center justify-center bg-[#0d0e12] px-4">
      {/* Perfect Square Box (aspect-square) */}

      <section
        ref={cardRef}
        className="flex aspect-square w-full max-w-sm flex-col justify-between rounded-xl border border-[#2563EB] bg-[#161922] p-8 text-center text-white shadow-xl"
      >
        {/* Top: App Brand & Badge */}
        <div>
          <span className="inline-block rounded border border-[#F97316] bg-[#F97316]/10 px-2 py-0.5 text-[11px] font-semibold tracking-wider text-[#F97316]">
            M.A.A.I.
          </span>
          <h1 className="mt-3 text-xl font-semibold tracking-tight text-white">
            Welcome Chirkurts
          </h1>
          <p className="mt-1.5 text-xs text-[#8b949e]">
            Sign up to continue with M.A.A.I.
          </p>
        </div>

        {/* Center: Google Button */}
        <div>
          <button
            onClick={googlelogin}
            className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#2563EB] bg-[#21262d] py-3 px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB]/20 active:bg-[#161b22]"
          >
            {/* Clean Rect Icon */}
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#F97316"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="4" ry="4" />
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>

        {/* Bottom: Subtle Footer note */}
        <p className="text-[11px] text-[#8b949e]">
          By continuing, you agree to our Terms & Privacy Policy.
        </p>
      </section>
    </main> }
    
    </div>
  );
};

export default Home;