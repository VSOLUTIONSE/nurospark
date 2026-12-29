type NeuroMotifProps = {
  variant: "brain" | "neural";
  className?: string;
};

/** Quiet background linework drawn from brain and neuron forms; purely decorative. */
export function NeuroMotif({ variant, className = "" }: NeuroMotifProps) {
  if (variant === "brain") {
    return (
      <svg
        className={`neuro-motif neuro-motif--brain ${className}`.trim()}
        viewBox="0 0 560 480"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M 118 294 C 80 250 78 188 112 139 C 153 79 232 43 314 51 C 398 59 468 104 500 170 C 523 219 517 278 480 317 C 444 355 381 365 326 344 C 295 332 266 329 236 337 C 193 348 145 331 118 294 Z" />
        <path className="soft" d="M 143 206 C 163 169 198 147 238 149 C 264 151 285 164 299 183" />
        <path d="M 241 112 C 233 149 244 187 270 211 C 291 231 316 239 343 238" />
        <path d="M 315 96 C 295 139 295 188 319 229 C 333 251 352 266 375 272" />
        <path className="soft" d="M 183 120 C 220 101 262 96 301 103" />
        <path d="M 365 102 C 387 133 399 171 396 207 C 393 236 381 257 365 270" />
        <path className="soft" d="M 425 143 C 446 171 458 203 458 235" />
        <path d="M 131 266 C 166 243 212 248 243 273 C 259 286 268 302 271 321" />
        <path className="soft" d="M 158 303 C 192 288 226 292 252 313" />
        <path className="soft" d="M 270 211 C 262 228 250 242 235 253" />
        <path d="M 389 354 C 420 343 468 354 487 385 C 502 411 487 440 453 447 C 417 455 379 441 362 413 C 349 391 360 363 389 354 Z" />
        <path className="soft" d="M 377 379 C 406 371 441 377 462 395" />
        <path className="soft" d="M 369 403 C 400 394 440 401 467 421" />
        <path className="soft" d="M 378 428 C 402 420 430 425 451 440" />
        <path d="M 289 342 C 288 375 297 414 317 449 C 322 458 330 465 339 469" />
        <path d="M 340 468 C 344 455 343 440 338 423 C 331 394 326 367 329 344" />
        <g className="nodes">
          <circle className="node" cx="143" cy="206" r="2.6" />
          <circle className="node" cx="458" cy="235" r="2.6" />
          <circle className="node" cx="235" cy="253" r="2.6" />
          <circle className="node" cx="339" cy="469" r="2.6" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className={`neuro-motif neuro-motif--neural ${className}`.trim()}
      viewBox="0 0 560 460"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M 156 266 C 163 256 184 256 192 267 C 199 278 191 294 177 297 C 162 300 150 286 156 266 Z" />
      <circle className="soft" cx="175" cy="276" r="7.5" />
      <path d="M 172 262 C 171 226 184 196 177 160 C 172 133 154 113 142 84" />
      <path d="M 177 160 C 198 142 219 123 237 99" />
      <path className="soft" d="M 213 128 C 231 129 247 139 259 152" />
      <path className="soft" d="M 237 99 C 247 84 259 72 273 62" />
      <path d="M 177 160 C 158 146 136 133 111 125" />
      <path className="soft" d="M 141 137 C 131 120 127 103 130 84" />
      <path d="M 142 84 C 135 69 125 55 114 43" />
      <path d="M 142 84 C 155 68 165 51 173 33" />
      <path d="M 160 288 C 136 307 111 324 82 337" />
      <path d="M 112 323 C 99 345 85 364 67 378" />
      <path className="soft" d="M 128 314 C 118 332 105 344 92 351" />
      <path d="M 181 296 C 197 322 214 345 238 364" />
      <path className="soft" d="M 205 337 C 224 342 243 337 258 325" />
      <path className="soft" d="M 222 352 C 236 368 251 378 270 385" />
      <path d="M 193 273 C 235 276 270 297 310 316 C 349 334 384 338 421 363" />
      <path d="M 310 316 C 330 296 359 286 387 285" />
      <path className="soft" d="M 359 292 C 380 304 398 316 416 324" />
      <path className="soft" d="M 370 288 C 385 272 405 262 425 260" />
      <path d="M 421 363 C 440 378 455 391 474 397" />
      <path d="M 421 363 C 443 359 461 349 481 342" />
      <path className="soft" d="M 403 351 C 417 365 423 381 425 399" />
      <g className="nodes">
        <circle className="node" cx="114" cy="43" r="3" />
        <circle className="node" cx="173" cy="33" r="3" />
        <circle className="node" cx="273" cy="62" r="2.6" />
        <circle className="node" cx="259" cy="152" r="2.6" />
        <circle className="node" cx="111" cy="125" r="3" />
        <circle className="node" cx="130" cy="84" r="2.6" />
        <circle className="node" cx="67" cy="378" r="3" />
        <circle className="node" cx="92" cy="351" r="2.6" />
        <circle className="node" cx="258" cy="325" r="2.6" />
        <circle className="node" cx="270" cy="385" r="3" />
        <circle className="node" cx="416" cy="324" r="2.6" />
        <circle className="node" cx="425" cy="260" r="2.6" />
        <circle className="node" cx="474" cy="397" r="3" />
        <circle className="node" cx="481" cy="342" r="3" />
        <circle className="node" cx="425" cy="399" r="2.6" />
      </g>
    </svg>
  );
}
