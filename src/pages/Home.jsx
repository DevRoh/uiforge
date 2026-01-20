import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Select from "react-select";
import { BsStars } from "react-icons/bs";
import { RiCodeSSlashLine } from "react-icons/ri";
import Editor from "@monaco-editor/react";
import { IoCopy } from "react-icons/io5";
import { PiExportBold } from "react-icons/pi";
import { RxOpenInNewWindow } from "react-icons/rx";
import { LuRefreshCcw } from "react-icons/lu";

const Home = () => {
  const options = [
    { value: "html-css", label: "HTML + CSS" },
    { value: "html-tailwind", label: "HTML + Tailwind CSS" },
    { value: "html-bootstrap", label: "HTML + Bootstrap" },
    { value: "html-css-js", label: "HTML + CSS + JS" },
    { value: "html-tailwind-bootstrap", label: "HTML + Tailwind + Bootstrap" },
  ];

  const [outputScreen, setOutputScreen] = useState(true);
  const [activeTab, setActiveTab] = useState("code");

  return (
    <>
      <Navbar />

      {/* MAIN WRAPPER */}
      <div className="flex items-stretch px-[100px] gap-[30px] justify-between h-[88vh]">

        {/* LEFT */}
        <div className="left w-[50%] h-full bg-[#141319] mt-5 p-[20px] py-[30px] rounded-xl flex flex-col">

          <h3 className="text-[25px] font-semibold sp-text">
            AI Component generator
          </h3>

          <p className="text-[gray] mt-2 text-[16px]">
            Describe your component and AI will code for you.
          </p>

          <p className="text-[15px] font-[700] mt-4">Framework</p>

          <Select
            className="cursor-pointer mt-2"
            options={options}
            styles={{
              control: (base, state) => ({
                ...base,
                backgroundColor: "#0f0f0f",
                borderColor: state.isFocused ? "#7c3aed" : "#2a2a2a",
                boxShadow: "none",
                "&:hover": { borderColor: "#7c3aed" },
              }),
              menu: (base) => ({
                ...base,
                backgroundColor: "#0f0f0f",
              }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isFocused
                  ? "#1f1f1f"
                  : state.isSelected
                  ? "#7c3aed"
                  : "#0f0f0f",
                color: "white",
              }),
              singleValue: (base) => ({
                ...base,
                color: "white",
              }),
              placeholder: (base) => ({
                ...base,
                color: "#9ca3af",
              }),
            }}
          />

          <p className="text-[15px] font-[700] mt-5">Describe your component</p>

          <textarea
            className="w-full min-h-[300px] bg-[#09090B] mt-2 rounded-xl p-[10px] placeholder-white/40"
            placeholder="Describe your UI component (e.g. pricing card, navbar, login form...)"
          />

          <div className="flex items-center justify-between mt-3">
            <p className="text-[gray]">Click to Generate your code</p>

            <button
              className="generate flex items-center justify-center px-6 py-[15px] rounded-lg cursor-pointer 
              bg-gradient-to-r from-purple-500 via-violet-600 to-fuchsia-600 
              text-white font-semibold 
              hover:from-purple-600 hover:via-violet-700 hover:to-fuchsia-700
              transition-all duration-300 
              shadow-[0_0_25px_rgba(168,85,247,0.35)] 
              hover:shadow-[0_0_35px_rgba(168,85,247,0.6)]
              gap-[5px]"
            >
              <BsStars />
              Generate
            </button>
          </div>

          {/* EXAMPLES */}
          <div className="mt-auto pt-6 border-t border-white/10">
            <p className="text-sm text-gray-400 mb-3">Try examples:</p>

            <div className="flex flex-col gap-3">
              <div className="cursor-pointer bg-[#0f0f0f] border border-white/10 rounded-lg p-3 hover:border-purple-500/50 transition">
                <p className="text-sm font-medium text-white">Pricing Card</p>
                <p className="text-xs text-gray-400">
                  Create a responsive pricing card with hover animation
                </p>
              </div>

              <div className="cursor-pointer bg-[#0f0f0f] border border-white/10 rounded-lg p-3 hover:border-purple-500/50 transition">
                <p className="text-sm font-medium text-white">Navbar</p>
                <p className="text-xs text-gray-400">
                  Build a responsive navbar with mobile menu
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="right mt-2 w-[50%] h-full bg-[#141319] mt-5 rounded-xl flex flex-col overflow-hidden">

          {/* TOP */}
          <div className="top w-full flex flex-col p-3">

            {/* TABS */}
            <div className="flex w-full bg-[#0f0e14] p-2 rounded-2xl gap-2">
              <button
                onClick={() => setActiveTab("code")}
                className={`flex-1 p-[10px] rounded-xl transition-all duration-300 ${
                  activeTab === "code"
                    ? "bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                    : "bg-transparent text-gray-400 hover:bg-white/5"
                }`}
              >
                Code
              </button>

              <button
                onClick={() => setActiveTab("preview")}
                className={`flex-1 p-[10px] rounded-xl transition-all duration-300 ${
                  activeTab === "preview"
                    ? "bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                    : "bg-transparent text-gray-400 hover:bg-white/5"
                }`}
              >
                Preview
              </button>
            </div>

            {/* HEADER */}
            <div className="top-2 bg-[#17171C] w-full h-[60px] flex items-center justify-between px-[10px] mt-2">
              <p className="font-bold">
                {activeTab === "code" ? "Code Editor" : "Live Preview"}
              </p>

              <div className="right flex items-center gap-[10px]">
                {activeTab === "code" ? (
                  <>
                    <button className="copy w-[40px] h-[40px] rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]">
                      <IoCopy />
                    </button>
                    <button className="export w-[40px] h-[40px] rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]">
                      <PiExportBold />
                    </button>
                  </>
                ) : (
                  <>
                    <button className="copy w-[40px] h-[40px] rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]">
                      <RxOpenInNewWindow />
                    </button>
                    <button className="export w-[40px] h-[40px] rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]">
                      <LuRefreshCcw />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* EDITOR / PREVIEW */}
          <div className="editor flex-1 overflow-auto">
            {activeTab === "code" ? (
              <Editor
                height="100%"
                theme="vs-dark"
                language="html"
                defaultValue=""
              />
            ) : (
              <div className="preview w-full h-full bg-white text-black p-4 overflow-auto">
                Live preview here
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
