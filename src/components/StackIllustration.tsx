import styles from "./StackIllustration.module.css";
import ReplayIllustration from "./ui/ReplayIllustration";

const request = "M67 202v54";
const response = "M138 300l117-35q11-3 11-15v-37";

export default function StackIllustration() {
  return (
    <ReplayIllustration>
      <svg
        viewBox="0 0 360 360"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        className="w-full"
      >
        {/* A single browser glyph stays legible beside the name on phones. */}
        <g className="md:hidden" strokeWidth="12">
          <rect
            x="29"
            y="66"
            width="302"
            height="240"
            rx="18"
            fill="currentColor"
          />
          <rect
            x="18"
            y="52"
            width="302"
            height="240"
            rx="18"
            className="fill-background"
          />
          <path
            d="M18 108V70Q18 52 36 52H302Q320 52 320 70V108Z"
            className="fill-primary"
          />
          <path d="M51 80h13m14 0h13m14 0h13" />
          <g strokeWidth="16">
            <path
              className={styles.bracket}
              pathLength="1"
              d="M119 160 74 200l45 40"
            />
            <path
              className={styles.bracket}
              pathLength="1"
              d="M219 160l45 40-45 40"
            />
            <path
              className={styles.slash}
              pathLength="1"
              d="M184 142l-30 116"
            />
          </g>
        </g>

        <g className="hidden md:inline">
          <defs>
            <pattern
              id="hatch"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <path d="M0 5 5 0" strokeWidth="1" />
            </pattern>
          </defs>
          {/* Construction lines and the cable connecting the three layers. */}
          <g strokeWidth="1">
            <path
              d="M34 35v274M235 6v302M326 44v220M7 89 279 7M10 223 349 121M15 344 352 243M166 64v281"
              strokeDasharray="4 5"
              opacity=".3"
            />
            <path d="M27 36h14m-7-7v14M319 54h14m-7-7v14M159 327h14m-7-7v14M292 295h14m-7-7v14" />
          </g>
          <path d={request + response} strokeWidth="6" />
          <path
            d={request + response}
            strokeWidth="3"
            className="stroke-primary"
          />
          <circle cx="208" cy="279" r="5" className="fill-background" />
          <g className={styles.signals} strokeLinecap="round">
            {[request, response].map((path) => (
              <g key={path}>
                <path d={path} pathLength="100" strokeWidth="11" />
                <path
                  d={path}
                  pathLength="100"
                  strokeWidth="7"
                  className="stroke-primary"
                />
              </g>
            ))}
          </g>

          {/* Browser window with a miniature web layout. */}
          <g transform="matrix(1 -.3 0 1 34 81)">
            <rect
              x="7"
              y="8"
              width="201"
              height="135"
              rx="6"
              fill="currentColor"
            />
            <rect width="201" height="135" rx="6" className="fill-background" />
            <path
              d="M0 25V6Q0 0 6 0H195Q201 0 201 6V25Z"
              className="fill-primary"
            />
            <path d="M13 13h5m6 0h5m6 0h5" strokeWidth="5" />
            <rect
              x="90"
              y="9"
              width="99"
              height="7"
              rx="3.5"
              className="fill-background"
              strokeWidth="1.5"
            />
            <path d="M94 12.5h91" strokeWidth="3" className={styles.progress} />
            <path d="M15 43h76v72H15Z" strokeWidth="1.5" />
            <circle
              cx="68"
              cy="62"
              r="10"
              className={styles.sun}
              stroke="none"
            />
            <path
              d="m15 101 28-33 21 28 12-14 15 19v14H15Z"
              fill="url(#hatch)"
              strokeWidth="1.5"
            />
            <path d="M108 48h68" strokeWidth="8" />
            <path d="M108 66h76m-76 10h58m-58 10h67" strokeWidth="3" />
            <rect
              x="108"
              y="99"
              width="41"
              height="16"
              rx="2"
              className={styles.button}
            />
            <path
              className={`${styles.pointer} stroke-background`}
              d="m115 107 4 27 6-7 6 10 6-3-7-10 10-1Z"
              fill="currentColor"
            />
          </g>

          {/* Terminal. */}
          <g transform="matrix(1 -.3 0 1 181 158)">
            <rect
              x="7"
              y="8"
              width="160"
              height="108"
              rx="6"
              className="fill-primary"
            />
            <rect width="160" height="108" rx="6" fill="currentColor" />
            <path
              d="M1 23h158"
              className="stroke-background"
              opacity=".35"
              strokeWidth="1"
            />
            <path
              d="M12 12h5m5 0h5m5 0h5"
              className="stroke-background"
              strokeWidth="4"
            />
            <g strokeWidth="4" className="stroke-primary">
              <path d="m18 39 10 8-10 8" />
              <path d="M34 55h16" className={styles.caret} />
              <g className={styles.line}>
                <path d="M18 72h22m30 0h44" className="stroke-background" />
                <path d="M48 72h14" />
              </g>
              <g className={styles.line}>
                <path d="M30 86h47m8 0h13" className="stroke-background" />
                <path d="M106 86h30" />
              </g>
            </g>
          </g>

          {/* Database. */}
          <ellipse
            cx="104"
            cy="321"
            rx="47"
            ry="15"
            fill="url(#hatch)"
            stroke="none"
          />
          {[291, 267, 243].map((y, index) => (
            <g key={y} transform={`translate(96 ${y})`}>
              <path
                d="M-47 0a47 15 0 0 1 94 0v22a47 15 0 0 1-94 0Z"
                className="fill-background"
              />
              <path d="M17 13Q44 11 47 0v22q-3 11-30 14Z" fill="currentColor" />
              <circle
                cx="31"
                cy="22"
                r="3"
                className={styles.light}
                style={{ animationDelay: `${1500 - index * 140}ms` }}
                stroke="none"
              />
            </g>
          ))}
          <ellipse cx="96" cy="243" rx="47" ry="15" className="fill-primary" />
        </g>
      </svg>
    </ReplayIllustration>
  );
}
