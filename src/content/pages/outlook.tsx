import {asset, report, to} from '@/lib/site';
import {Figures} from '@/components/Figures';

export default function Outlook() {
  return (<>
    <section className="pub ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('research')}>{"Insights & Research"}</a></li>
            <li aria-current="page">Outlook, December 2026</li>
          </ol>
        </nav>
        <p className="tag"><a href={to('research', 'outlooks')}><b>SozoRock Outlook</b></a></p>
        <h1>What will health care cost you in 2027?</h1>
        <p>Premiums held steady for six years. Then they jumped 41% in two. Those who plan now will feel it least.</p>
        <p className="act cta"><a rel="noopener noreferrer" className="btn" href={report('outlook')}>Download the report</a></p>
        <p className="by">December 2026. By Dr. Oluwabiyi Adeyemo. 18 pages. No sign-up.</p>
      </div>
      <figure>
        <span><img loading="lazy" src={asset('img/a-outlook.webp')} srcSet={asset('img/a-outlook-m.webp 800w, img/a-outlook.webp 1620w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Monthly premium for the average benchmark plan: 478 dollars in 2019, 497 dollars in 2025 and 703 dollars in 2027" width="1440" height="1080" /><span className="pt low" aria-hidden="true" style={{left: "28.6%", top: "67.6%"}}><b>$478</b>2019</span><span className="pt low" aria-hidden="true" style={{left: "77.6%", top: "61.6%"}}><b>$497</b>2025</span><span className="pt side" aria-hidden="true" style={{left: "84.7%", top: "25.2%"}}><b>$703</b>2027</span></span>
      </figure>
    </section>
    <p className="src">Average monthly benchmark premium for a 40-year-old, before tax credits. KFF, updated November 6, 2026.</p>
    <section className="glance" aria-label="At a glance">
      <div className="ice">
        <div className="pic">
          <Figures of="sy-work" className="dt sy " viewBox="0 0 100 100" label="43 of every 100 new jobs" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,0 10 0 10,10 10 0 11,20 10 0 12,30 10 0 13,40 10 0 14,50 10 0 15,60 10 0 16,70 10 0 17,80 10 0 18,90 10 0 19,0 20 0 20,10 20 0 21,20 20 0 22,30 20 0 23,40 20 0 24,50 20 0 25,60 20 0 26,70 20 0 27,80 20 0 28,90 20 0 29,0 30 0 30,10 30 0 31,20 30 0 32,30 30 0 33,40 30 0 34,50 30 0 35,60 30 0 36,70 30 0 37,80 30 0 38,90 30 0 39,0 40 0 40,10 40 0 41,20 40 0 42,30 40 1,40 40 1,50 40 1,60 40 1,70 40 1,80 40 1,90 40 1,0 50 1,10 50 1,20 50 1,30 50 1,40 50 1,50 50 1,60 50 1,70 50 1,80 50 1,90 50 1,0 60 1,10 60 1,20 60 1,30 60 1,40 60 1,50 60 1,60 60 1,70 60 1,80 60 1,90 60 1,0 70 1,10 70 1,20 70 1,30 70 1,40 70 1,50 70 1,60 70 1,70 70 1,80 70 1,90 70 1,0 80 1,10 80 1,20 80 1,30 80 1,40 80 1,50 80 1,60 80 1,70 80 1,80 80 1,90 80 1,0 90 1,10 90 1,20 90 1,30 90 1,40 90 1,50 90 1,60 90 1,70 90 1,80 90 1,90 90 1" />
        </div>
        <h2>43 of every 100 new jobs</h2>
        <p>were in health care, which employs about 12 of every 100 workers.</p>
        <small>Bureau of Labor Statistics, October 2025 to October 2026; SozoRock calculation</small>
      </div>
      <div className="mist">
        <div className="pic">
          <Figures of="sy-person" className="dt sy from27" viewBox="0 0 70 50" label="34 million people uninsured in 2027, 7 million more than in 2025" classes={["on"]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,0 10 0 7,10 10 0 8,20 10 0 9,30 10 0 10,40 10 0 11,50 10 0 12,60 10 0 13,0 20 0 14,10 20 0 15,20 20 0 16,30 20 0 17,40 20 0 18,50 20 0 19,60 20 0 20,0 30 0 21,10 30 0 22,20 30 0 23,30 30 0 24,40 30 0 25,50 30 0 26,60 30 0 27,0 40 0 28,10 40 0 29,20 40 0 30,30 40 0 31,40 40 0 32,50 40 0 33" />
        </div>
        <h2>34.1 million uninsured</h2>
        <p>projected for 2027. The dark figures are the 7.5 million added since 2025. One figure is a million people.</p>
        <small>Congressional Budget Office</small>
      </div>
      <div className="blue">
        <div className="pic">
          <Figures of="sy-lock" className="dt sy tiny" viewBox="0 0 230 200" label="460 ransomware complaints" classes={["on"]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,100 0 0 10,110 0 0 11,120 0 0 12,130 0 0 13,140 0 0 14,150 0 0 15,160 0 0 16,170 0 0 17,180 0 0 18,190 0 0 19,200 0 0 20,210 0 0 21,220 0 0 22,0 10 0 23,10 10 0 24,20 10 0 25,30 10 0 26,40 10 0 27,50 10 0 28,60 10 0 29,70 10 0 30,80 10 0 31,90 10 0 32,100 10 0 33,110 10 0 34,120 10 0 35,130 10 0 36,140 10 0 37,150 10 0 38,160 10 0 39,170 10 0 40,180 10 0 41,190 10 0 42,200 10 0 43,210 10 0 44,220 10 0 45,0 20 0 46,10 20 0 47,20 20 0 48,30 20 0 49,40 20 0 50,50 20 0 51,60 20 0 52,70 20 0 53,80 20 0 54,90 20 0 55,100 20 0 56,110 20 0 57,120 20 0 58,130 20 0 59,140 20 0 60,150 20 0 61,160 20 0 62,170 20 0 63,180 20 0 64,190 20 0 65,200 20 0 66,210 20 0 67,220 20 0 68,0 30 0 69,10 30 0 70,20 30 0 71,30 30 0 72,40 30 0 73,50 30 0 74,60 30 0 75,70 30 0 76,80 30 0 77,90 30 0 78,100 30 0 79,110 30 0 80,120 30 0 81,130 30 0 82,140 30 0 83,150 30 0 84,160 30 0 85,170 30 0 86,180 30 0 87,190 30 0 88,200 30 0 89,210 30 0 90,220 30 0 91,0 40 0 92,10 40 0 93,20 40 0 94,30 40 0 95,40 40 0 96,50 40 0 97,60 40 0 98,70 40 0 99,80 40 0 100,90 40 0 101,100 40 0 102,110 40 0 103,120 40 0 104,130 40 0 105,140 40 0 106,150 40 0 107,160 40 0 108,170 40 0 109,180 40 0 110,190 40 0 111,200 40 0 112,210 40 0 113,220 40 0 114,0 50 0 115,10 50 0 116,20 50 0 117,30 50 0 118,40 50 0 119,50 50 0 120,60 50 0 121,70 50 0 122,80 50 0 123,90 50 0 124,100 50 0 125,110 50 0 126,120 50 0 127,130 50 0 128,140 50 0 129,150 50 0 130,160 50 0 131,170 50 0 132,180 50 0 133,190 50 0 134,200 50 0 135,210 50 0 136,220 50 0 137,0 60 0 138,10 60 0 139,20 60 0 140,30 60 0 141,40 60 0 142,50 60 0 143,60 60 0 144,70 60 0 145,80 60 0 146,90 60 0 147,100 60 0 148,110 60 0 149,120 60 0 150,130 60 0 151,140 60 0 152,150 60 0 153,160 60 0 154,170 60 0 155,180 60 0 156,190 60 0 157,200 60 0 158,210 60 0 159,220 60 0 160,0 70 0 161,10 70 0 162,20 70 0 163,30 70 0 164,40 70 0 165,50 70 0 166,60 70 0 167,70 70 0 168,80 70 0 169,90 70 0 170,100 70 0 171,110 70 0 172,120 70 0 173,130 70 0 174,140 70 0 175,150 70 0 176,160 70 0 177,170 70 0 178,180 70 0 179,190 70 0 180,200 70 0 181,210 70 0 182,220 70 0 183,0 80 0 184,10 80 0 185,20 80 0 186,30 80 0 187,40 80 0 188,50 80 0 189,60 80 0 190,70 80 0 191,80 80 0 192,90 80 0 193,100 80 0 194,110 80 0 195,120 80 0 196,130 80 0 197,140 80 0 198,150 80 0 199,160 80 0 200,170 80 0 201,180 80 0 202,190 80 0 203,200 80 0 204,210 80 0 205,220 80 0 206,0 90 0 207,10 90 0 208,20 90 0 209,30 90 0 210,40 90 0 211,50 90 0 212,60 90 0 213,70 90 0 214,80 90 0 215,90 90 0 216,100 90 0 217,110 90 0 218,120 90 0 219,130 90 0 220,140 90 0 221,150 90 0 222,160 90 0 223,170 90 0 224,180 90 0 225,190 90 0 226,200 90 0 227,210 90 0 228,220 90 0 229,0 100 0 230,10 100 0 231,20 100 0 232,30 100 0 233,40 100 0 234,50 100 0 235,60 100 0 236,70 100 0 237,80 100 0 238,90 100 0 239,100 100 0 240,110 100 0 241,120 100 0 242,130 100 0 243,140 100 0 244,150 100 0 245,160 100 0 246,170 100 0 247,180 100 0 248,190 100 0 249,200 100 0 250,210 100 0 251,220 100 0 252,0 110 0 253,10 110 0 254,20 110 0 255,30 110 0 256,40 110 0 257,50 110 0 258,60 110 0 259,70 110 0 260,80 110 0 261,90 110 0 262,100 110 0 263,110 110 0 264,120 110 0 265,130 110 0 266,140 110 0 267,150 110 0 268,160 110 0 269,170 110 0 270,180 110 0 271,190 110 0 272,200 110 0 273,210 110 0 274,220 110 0 275,0 120 0 276,10 120 0 277,20 120 0 278,30 120 0 279,40 120 0 280,50 120 0 281,60 120 0 282,70 120 0 283,80 120 0 284,90 120 0 285,100 120 0 286,110 120 0 287,120 120 0 288,130 120 0 289,140 120 0 290,150 120 0 291,160 120 0 292,170 120 0 293,180 120 0 294,190 120 0 295,200 120 0 296,210 120 0 297,220 120 0 298,0 130 0 299,10 130 0 300,20 130 0 301,30 130 0 302,40 130 0 303,50 130 0 304,60 130 0 305,70 130 0 306,80 130 0 307,90 130 0 308,100 130 0 309,110 130 0 310,120 130 0 311,130 130 0 312,140 130 0 313,150 130 0 314,160 130 0 315,170 130 0 316,180 130 0 317,190 130 0 318,200 130 0 319,210 130 0 320,220 130 0 321,0 140 0 322,10 140 0 323,20 140 0 324,30 140 0 325,40 140 0 326,50 140 0 327,60 140 0 328,70 140 0 329,80 140 0 330,90 140 0 331,100 140 0 332,110 140 0 333,120 140 0 334,130 140 0 335,140 140 0 336,150 140 0 337,160 140 0 338,170 140 0 339,180 140 0 340,190 140 0 341,200 140 0 342,210 140 0 343,220 140 0 344,0 150 0 345,10 150 0 346,20 150 0 347,30 150 0 348,40 150 0 349,50 150 0 350,60 150 0 351,70 150 0 352,80 150 0 353,90 150 0 354,100 150 0 355,110 150 0 356,120 150 0 357,130 150 0 358,140 150 0 359,150 150 0 360,160 150 0 361,170 150 0 362,180 150 0 363,190 150 0 364,200 150 0 365,210 150 0 366,220 150 0 367,0 160 0 368,10 160 0 369,20 160 0 370,30 160 0 371,40 160 0 372,50 160 0 373,60 160 0 374,70 160 0 375,80 160 0 376,90 160 0 377,100 160 0 378,110 160 0 379,120 160 0 380,130 160 0 381,140 160 0 382,150 160 0 383,160 160 0 384,170 160 0 385,180 160 0 386,190 160 0 387,200 160 0 388,210 160 0 389,220 160 0 390,0 170 0 391,10 170 0 392,20 170 0 393,30 170 0 394,40 170 0 395,50 170 0 396,60 170 0 397,70 170 0 398,80 170 0 399,90 170 0 400,100 170 0 401,110 170 0 402,120 170 0 403,130 170 0 404,140 170 0 405,150 170 0 406,160 170 0 407,170 170 0 408,180 170 0 409,190 170 0 410,200 170 0 411,210 170 0 412,220 170 0 413,0 180 0 414,10 180 0 415,20 180 0 416,30 180 0 417,40 180 0 418,50 180 0 419,60 180 0 420,70 180 0 421,80 180 0 422,90 180 0 423,100 180 0 424,110 180 0 425,120 180 0 426,130 180 0 427,140 180 0 428,150 180 0 429,160 180 0 430,170 180 0 431,180 180 0 432,190 180 0 433,200 180 0 434,210 180 0 435,220 180 0 436,0 190 0 437,10 190 0 438,20 190 0 439,30 190 0 440,40 190 0 441,50 190 0 442,60 190 0 443,70 190 0 444,80 190 0 445,90 190 0 446,100 190 0 447,110 190 0 448,120 190 0 449,130 190 0 450,140 190 0 451,150 190 0 452,160 190 0 453,170 190 0 454,180 190 0 455,190 190 0 456,200 190 0 457,210 190 0 458,220 190 0 459" />
        </div>
        <h2>460 ransomware complaints</h2>
        <p>came from health care in 2025, the most of any critical sector. One lock is one complaint.</p>
        <small>Federal Bureau of Investigation</small>
      </div>
    </section>
    <section className="take">
      <div>
        <h2>Key takeaways</h2>
        <p className="why"><b>Why it matters</b>Coverage decides who sees a doctor. In 2025, 45 of every 100 uninsured adults skipped care because of the cost.</p>
      </div>
      <ul>
        <li><b>Coverage costs more.</b>{" New York’s average benchmark premium reaches $1,041 a month in 2027, up from $817."}</li>
        <li><b>Hiring leans on health care.</b>{" If coverage shrinks, the jobs it pays for can slow too."}</li>
        <li><b>People use AI for health advice, and want a person in charge.</b>{" One in three adults asked a chatbot in the past year. For seven of eight care tasks, most often they want human review."}</li>
        <li><b>Attackers use AI too.</b>{" One in four malicious breaches across industries was AI-enabled."}</li>
      </ul>
    </section>
    <section className="band white">
      <h2>What it means for you.</h2>
      <p className="lead">Choose the one closest to you.</p>
      <ol className="wall roles">
        <li><h3><button type="button" aria-expanded="true" aria-controls="r1-0">Residents</button></h3><div className="face" id="r1-0">
            <div>
              <p className="n">{"Compare the monthly price, the deductible and the doctors before you choose. If cost keeps you from care, see the "}<a href={to('primary-care')}>Primary Care Access Program</a>.</p>
              <p className="todo"><b>Why now</b>Premiums rise in January. Some people on Medicaid will need to report work or an exemption.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r1-1">Employers and training providers</button></h3><div className="face" id="r1-1" hidden>
            <div>
              <p className="n">{"Forecast staffing five years out and train to the gaps, with "}<a href={to('workforce')}>Workforce Capacity</a>.</p>
              <p className="todo"><b>Why now</b>Clinical and security skills are needed at the same time, and thin clinics feel it first.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r1-2">Health systems</button></h3><div className="face" id="r1-2" hidden>
            <div>
              <p className="n">Require multifactor sign-in, logged access and prompt breach notice from every vendor. Approve AI tools before they spread.</p>
              <p className="todo"><b>Why now</b>Vendors and AI tools open new ways in.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r1-3">Counties and states</button></h3><div className="face" id="r1-3" hidden>
            <div>
              <p className="n">{"List critical services, systems, vendors and staff now. Find rising need with "}<a href={to('health-access', 'my-county')}>free county data</a>.</p>
              <p className="todo"><b>Why now</b>Only 28% of states fund AI directly, so help may arrive late.</p>
            </div>
          </div></li>
      </ol>
    </section>
    <section className="band ice">
      <div className="join">
        <div>
          <h2>Before you use it.</h2>
          <dl className="rows down">
            <div><dt>Who it is for</dt><dd>Residents, employers, health systems and public agencies.</dd></div>
            <div>
              <dt>How it was made</dt>
              <dd>It brings together public data from the sources it names. Projections are labeled as projections.</dd>
            </div>
          </dl>
        </div>
        <div className="cite">
          <h3>Cite this work</h3>
          <blockquote>{"Dr. Oluwabiyi Adeyemo (2026, December). "}<i>Health care costs in 2027: What higher premiums and AI threats mean for families, jobs, and care</i>{" (SozoRock Outlook). The SozoRock Foundation."}</blockquote>
          <p className="act"><button className="btn" type="button" data-copy="">Copy the citation</button></p>
          <p className="said" role="status" />
        </div>
      </div>
    </section>
    <section className="band last blue">
      <div className="end">
        <h2>Planning for 2027? Let’s compare notes.</h2>
        <p className="act cta"><a className="btn" href={to('contact')}>Contact us</a></p>
      </div>
    </section>
    <section className="band more">
      <h2>Read next.</h2>
      <ul className="tiles two-up">
        <li className="h"><a className="tile ice" href={to('outlook-october')}><img src={asset('img/a-oct.webp')} srcSet={asset('img/a-oct-m.webp 800w, img/a-oct.webp 1530w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Three doors: one open wide, one halfway and one only a little" width="1440" height="1080" loading="lazy" /><span className="tt"><small>SozoRock Outlook, October 2026. By Dr. Oluwabiyi Adeyemo</small><b>The economy is growing. Is it reaching you?</b><span>Workers at smaller firms pay $2,847 more a year for family coverage. Read it for three tests of who growth leaves out.</span></span></a></li>
        <li className="h"><a className="tile ice" href={to('rural-equity')}><img src={asset('img/a-rebs.webp')} srcSet={asset('img/a-rebs-m.webp 800w, img/a-rebs.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Four large rings, linked together" width="1440" height="1080" loading="lazy" /><span className="tt"><small>Rural Equity Blueprint Series, Volume 1, 2025. By Dr. Oluwabiyi Adeyemo</small><b>Why is care nearby still out of reach?</b><span>A clinic can be ten minutes away and still feel far. Read it for the four parts a county has to link.</span></span></a></li>
      </ul>
    </section>
  </>);
}
