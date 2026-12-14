"use client";

import { useState } from "react";

export default function PersonalMosaic() {
  const [focusedMem, setFocusedMem] = useState<string | null>(null);

  return (
    <>
                    <div className="home-studio">
                      <p className="eyebrow">
                        05 / BEYOND THE CODE<span className="caret" aria-hidden="true">|</span>
                      </p>
                      <h3 className="mosaic-title">
                        Memories,
                        <br />
                        <em>in focus.</em>
                      </h3>
                      <div className="mosaic-labels">
                        <span>SIX CORNERS OF WHO I AM</span>
                        <span>HOVER A MEMORY TO BRING IT INTO FOCUS</span>
                      </div>
                      <div className="mosaic">
                        <div
                          className={`mem g-hob${focusedMem === "hobbies" ? " is-focus" : ""}`}
                          tabIndex={0}
                          role="button"
                          aria-label="Hobbies"
                          onClick={() => setFocusedMem(focusedMem === "hobbies" ? null : "hobbies")}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setFocusedMem(focusedMem === "hobbies" ? null : "hobbies");
                            }
                          }}
                        >
                          <div className="mem-img">
                            <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                              <rect width="600" height="400" fill="#dce7dd"></rect>
                              <circle cx="120" cy="110" r="95" fill="#93ab91"></circle>
                              <rect x="250" y="40" width="210" height="165" rx="26" fill="#557658"></rect>
                              <circle cx="480" cy="300" r="115" fill="#c9d6c8"></circle>
                              <rect x="50" y="235" width="230" height="115" rx="22" fill="#304d38"></rect>
                              <path d="M300 350 L420 225 L545 350z" fill="#e8e9df"></path>
                              <circle cx="360" cy="122" r="26" fill="#e8ece6"></circle>
                              <circle cx="150" cy="292" r="16" fill="#93ab91"></circle>
                              <rect x="500" y="60" width="60" height="60" rx="14" fill="#f7f8f5"></rect>
                            </svg>
                          </div>
                          <span className="mem-chip"><i>01</i>Hobbies</span>
                        </div>

                        <div className="blk g-b1" style={{ background: "#c9d6c8" }}>
                          <svg viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#557658" strokeOpacity=".55" strokeWidth="1.4"><circle cx="140" cy="60" r="22"></circle><circle cx="140" cy="60" r="42"></circle><circle cx="140" cy="60" r="62"></circle></g><circle cx="140" cy="60" r="7" fill="#304d38"></circle></svg>
                        </div>

                        <div
                          className={`mem g-int${focusedMem === "interests" ? " is-focus" : ""}`}
                          tabIndex={0}
                          role="button"
                          aria-label="Interests and passions"
                          onClick={() => setFocusedMem(focusedMem === "interests" ? null : "interests")}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setFocusedMem(focusedMem === "interests" ? null : "interests");
                            }
                          }}
                        >
                          <div className="mem-img">
                            <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                              <rect width="300" height="300" fill="#304d38"></rect>
                              <circle cx="150" cy="150" r="112" fill="none" stroke="#557658" strokeWidth="2"></circle>
                              <g stroke="#93ab91" strokeOpacity=".7" strokeWidth="2" fill="none"><path d="M60 70 L150 40 L240 110 L300 60"></path><path d="M240 110 L210 200 L120 170 L60 70"></path><path d="M120 170 L90 240 L200 270 L210 200"></path></g>
                              <g fill="#93ab91" fillOpacity=".35"><circle cx="60" cy="70" r="18"></circle><circle cx="150" cy="40" r="16"></circle><circle cx="240" cy="110" r="18"></circle><circle cx="210" cy="200" r="16"></circle><circle cx="120" cy="170" r="16"></circle><circle cx="90" cy="240" r="14"></circle><circle cx="200" cy="270" r="14"></circle></g>
                              <g fill="#e8ece6"><circle cx="60" cy="70" r="6"></circle><circle cx="150" cy="40" r="5"></circle><circle cx="240" cy="110" r="6"></circle><circle cx="210" cy="200" r="5"></circle><circle cx="120" cy="170" r="5"></circle><circle cx="90" cy="240" r="4"></circle><circle cx="200" cy="270" r="4"></circle></g>
                            </svg>
                          </div>
                          <span className="mem-chip"><i>02</i>Interests &amp; passions</span>
                        </div>

                        <div
                          className={`mem g-pet${focusedMem === "pets" ? " is-focus" : ""}`}
                          tabIndex={0}
                          role="button"
                          aria-label="Pets"
                          onClick={() => setFocusedMem(focusedMem === "pets" ? null : "pets")}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setFocusedMem(focusedMem === "pets" ? null : "pets");
                            }
                          }}
                        >
                          <div className="mem-img">
                            <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                              <rect width="300" height="300" fill="#e8e9df"></rect>
                              <circle cx="150" cy="150" r="125" fill="#c9d6c8"></circle>
                              <ellipse cx="150" cy="195" rx="64" ry="52" fill="#557658"></ellipse>
                              <ellipse cx="72" cy="128" rx="22" ry="30" fill="#304d38" transform="rotate(-20 72 128)"></ellipse>
                              <ellipse cx="120" cy="82" rx="24" ry="32" fill="#304d38" transform="rotate(-8 120 82)"></ellipse>
                              <ellipse cx="182" cy="82" rx="24" ry="32" fill="#304d38" transform="rotate(8 182 82)"></ellipse>
                              <ellipse cx="230" cy="128" rx="22" ry="30" fill="#304d38" transform="rotate(20 230 128)"></ellipse>
                            </svg>
                          </div>
                          <span className="mem-chip"><i>03</i>Pets</span>
                        </div>

                        <div className="blk g-b2" style={{ background: "#93ab91" }}>
                          <svg viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="#f7f8f5" fillOpacity=".7">{[40, 80, 120, 160, 200, 240].map((cx) => [30, 60, 90].map((cy) => (<circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4"></circle>)))}</g></svg>
                        </div>

                        <div
                          className={`mem g-tas${focusedMem === "tastes" ? " is-focus" : ""}`}
                          tabIndex={0}
                          role="button"
                          aria-label="Tastes and preferences"
                          onClick={() => setFocusedMem(focusedMem === "tastes" ? null : "tastes")}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setFocusedMem(focusedMem === "tastes" ? null : "tastes");
                            }
                          }}
                        >
                          <div className="mem-img">
                            <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                              <rect width="300" height="300" fill="#e1ece7"></rect>
                              <circle cx="110" cy="125" r="92" fill="#304d38"></circle>
                              <circle cx="110" cy="125" r="64" fill="none" stroke="#557658" strokeWidth="3"></circle>
                              <circle cx="110" cy="125" r="42" fill="none" stroke="#557658" strokeWidth="2"></circle>
                              <circle cx="110" cy="125" r="26" fill="#c9d6c8"></circle>
                              <circle cx="110" cy="125" r="6" fill="#304d38"></circle>
                              <rect x="170" y="175" width="100" height="84" rx="16" fill="#ffffff"></rect>
                              <path d="M270 193 a22 22 0 0 1 0 44" fill="none" stroke="#ffffff" strokeWidth="10"></path>
                              <rect x="170" y="175" width="100" height="26" rx="12" fill="#93ab91"></rect>
                              <path d="M200 160 q-10-14 0-26 M230 160 q-10-14 0-26" fill="none" stroke="#93ab91" strokeWidth="4" strokeLinecap="round"></path>
                            </svg>
                          </div>
                          <span className="mem-chip"><i>04</i>Tastes &amp; preferences</span>
                        </div>

                        <div
                          className={`mem g-spo${focusedMem === "sport" ? " is-focus" : ""}`}
                          tabIndex={0}
                          role="button"
                          aria-label="Favorite sport"
                          onClick={() => setFocusedMem(focusedMem === "sport" ? null : "sport")}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setFocusedMem(focusedMem === "sport" ? null : "sport");
                            }
                          }}
                        >
                          <div className="mem-img">
                            <svg viewBox="0 0 600 266" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                              <rect width="600" height="266" fill="#557658"></rect>
                              <rect x="0" y="0" width="100" height="266" fill="#4d6e50"></rect><rect x="200" y="0" width="100" height="266" fill="#4d6e50"></rect><rect x="400" y="0" width="100" height="266" fill="#4d6e50"></rect>
                              <g fill="none" stroke="#e8ece6" strokeOpacity=".85" strokeWidth="3"><rect x="30" y="26" width="540" height="214" rx="4"></rect><path d="M300 26 V240"></path><circle cx="300" cy="133" r="48"></circle><rect x="30" y="85" width="70" height="96"></rect><rect x="500" y="85" width="70" height="96"></rect></g>
                              <circle cx="410" cy="170" r="28" fill="#f7f8f5"></circle>
                              <path d="M410 152 l14 10 -5 17 h-18 l-5-17z" fill="#304d38"></path>
                            </svg>
                          </div>
                          <span className="mem-chip"><i>05</i>Favorite sport</span>
                        </div>

                        <div className="blk g-b3" style={{ background: "#dfe9dd" }}>
                          <svg viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M280 0 V120 H160 a120 120 0 0 1 120 -120z" fill="#93ab91" fillOpacity=".7"></path><path d="M280 0 V70 H210 a70 70 0 0 1 70 -70z" fill="#557658"></path></svg>
                        </div>

                        <div className="blk g-b4" style={{ background: "#304d38" }}>
                          <svg viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="#9ab39a" strokeWidth="3" strokeLinecap="round"><path d="M140 30 V90"></path><path d="M114 45 L166 75"></path><path d="M114 75 L166 45"></path></g></svg>
                        </div>

                        <div
                          className={`mem g-pla${focusedMem === "plans" ? " is-focus" : ""}`}
                          tabIndex={0}
                          role="button"
                          aria-label="Plans and future vision"
                          onClick={() => setFocusedMem(focusedMem === "plans" ? null : "plans")}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setFocusedMem(focusedMem === "plans" ? null : "plans");
                            }
                          }}
                        >
                          <div className="mem-img">
                            <svg viewBox="0 0 900 125" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                              <rect width="900" height="125" fill="#e1ece7"></rect>
                              <circle cx="690" cy="62" r="42" fill="#c9d6c8"></circle>
                              <circle cx="690" cy="62" r="64" fill="none" stroke="#93ab91" strokeOpacity=".6" strokeWidth="2"></circle>
                              <path d="M0 95 C120 60 220 70 330 88 S560 70 680 95 S820 80 900 92 V125 H0z" fill="#93ab91"></path>
                              <path d="M0 112 C140 92 260 104 400 110 S700 96 900 108 V125 H0z" fill="#304d38"></path>
                              <path d="M30 104 C180 86 300 96 430 90 S600 80 650 70" fill="none" stroke="#f7f8f5" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round"></path>
                            </svg>
                          </div>
                          <span className="mem-chip"><i>06</i>Plans &amp; future vision</span>
                        </div>

                        <div className="blk g-b5" style={{ background: "#e4ece2" }}>
                          <svg viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="#c9d6c8" strokeWidth="10"><path d="M-20 140 L100 -20"></path><path d="M30 140 L150 -20"></path><path d="M80 140 L200 -20"></path><path d="M130 140 L250 -20"></path><path d="M180 140 L300 -20"></path></g></svg>
                        </div>
                      </div>
                    </div>
    </>
  );
}
