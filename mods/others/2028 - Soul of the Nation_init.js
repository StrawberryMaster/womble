campaignTrail_temp.global_parameter_json = [
    {
        "model": "campaign_trail.global_parameter",
        "pk": 1,
        "fields": {
            "vote_variable": 1.125,
            "max_swing": 0.12,
            "start_point": 0.94,
            "candidate_issue_weight": 10,
            "running_mate_issue_weight": 3,
            "issue_stance_1_max": -0.71,
            "issue_stance_2_max": -0.3,
            "issue_stance_3_max": -0.125,
            "issue_stance_4_max": 0.125,
            "issue_stance_5_max": 0.3,
            "issue_stance_6_max": 0.71,
            "global_variance": 0.01,
            "state_variance": 0.005,
            "question_count": 25,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
]

campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 20,
        "fields": {
            "year": 2016,
            "display_year": "2028: SOUL OF THE NATION",
            "summary": "\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Collapse Messaging — XP Blue Theme</title>\n  <style>\n    body {\n      color: #00224d;\n      font-size: 16px;\n      font-style: italic;\n    }\n\n    .xp-text {\n      letter-spacing: 0.02em;\n      font-weight: 500;\n      text-shadow: 1px 1px 0 #aaccff88;\n      max-width: 720px;\n      margin: auto;\n      padding: 20px;\n      border-radius: 12px;\n    }\n\n    .tooltip-word {\n      position: relative;\n      cursor: help;\n      font-weight: 600;\n      color: #002d6a;\n      border-bottom: 1.5px dotted #0044cc;\n      transition: color 0.3s ease, text-shadow 0.3s ease, border-color 0.3s ease;\n      font-style: italic;\n    }\n\n    .tooltip-word:hover {\n      color: #0055ff;\n      text-shadow:\n        0 0 1px #77aaff,\n        0 0 2px #003399;\n      border-color: #77aaff;\n    }\n\n    .tooltip-word .tooltip-content {\n      position: absolute;\n      bottom: 130%;\n      left: 50%;\n      transform: translateX(-50%) translateY(8px);\n      background: linear-gradient(180deg, #4d79ff, #003399);\n      color: #fff;\n      font-size: 12px;\n      font-family: Verdana, Geneva, Tahoma, sans-serif;\n      font-weight: 700;\n      padding: 8px 10px;\n      border: 2px outset #003399;\n      border-radius: 4px;\n      box-shadow: 2px 2px 8px rgba(0, 51, 153, 0.8);\n      white-space: nowrap;\n      opacity: 0;\n      visibility: hidden;\n      pointer-events: none;\n      z-index: 10;\n      transition:\n        opacity 0.35s ease,\n        transform 0.35s ease,\n        visibility 0s linear 0.35s;\n      text-shadow: 1px 1px 2px #000044;\n      filter: drop-shadow(0 0 2px #0033aa);\n    }\n\n    .tooltip-word:hover .tooltip-content {\n      opacity: 1;\n      visibility: visible;\n      pointer-events: none;\n      transition-delay: 0s;\n      transform: translateX(-50%) translateY(0);\n    }\n\n    .tooltip-content img {\n      display: block;\n      margin-top: 5px;\n      max-width: 180px;\n      max-height: 120px;\n      border: 1px solid #fff;\n      box-shadow: 0 0 5px #000055;\n    }\n\n    .bold {\n      font-weight: 700;\n    }\n\n    .underline {\n      text-decoration: underline;\n    }\n\n    .caps {\n      text-transform: uppercase;\n      font-weight: 700;\n    }\n  </style>\n</head>\n<body>\n\n<div class=\"xp-text\">\n  <span class=\"tooltip-word\">\n    2028. The nation reels in dysfunction.\n    <span class=\"tooltip-content\">\n      Inflation soars, institutions fray.\n      <img src=\"https://i.imgur.com/WraYo57.png\" alt=\"Crumbling Capitol\">\n    </span>\n  </span>  \n  Major cities are hollowed out by crime and flight. Faith, law, and civil order—<span class=\"tooltip-word\">\n    corroded\n    <span class=\"tooltip-content\">\n      Eroded by policy and neglect.\n      <img src=\"https://i.imgur.com/a1eWV3Q.png\" alt=\"Abandoned Church\">\n    </span>\n  </span> in the name of making America Great Again.\n  <br><br>\n  Donald Trump emerges once more—<span class=\"tooltip-word underline bold\">\n    for a third term\n    <span class=\"tooltip-content\">\n      Legal challenges linger, but the campaign rolls on.\n      <img src=\"https://i.imgur.com/nTac31I.png\" alt=\"Rally Crowd\">\n    </span>\n  </span>—flanked now by Senator Marco Rubio, after Vance was pushed aside in a silent intraparty coup. Kamala Harris, unpopular and embattled, secures renomination with no real challenger.\n  <br><br>\n  The campaign is a <span class=\"tooltip-word\">\n    re-match\n    <span class=\"tooltip-content\">\n      But stakes have only grown.\n      <img src=\"https://i.imgur.com/r0FSxKU.png\">\n    </span>\n  </span>—but one weighed down by four more years of division, censorship, and economic instability.\n  <span class=\"tooltip-word caps\">\n    The soul of the nation\n    <span class=\"tooltip-content\">\n      It won’t survive another wrong turn.\n      <img src=\"https://i.imgur.com/jhGpEog.jpeg\" alt=\"Abandoned Schoolhouse\">\n    </span>\n  </span> hangs in the balance. There are no more guardrails. There is no next time.\n</div>\n\n</body>\n</html>\n",
            "site_description": "<style>.xp-text { color: #00224d; font-size: 14px; font-style: italic; letter-spacing: 0.02em; font-weight: 500; text-shadow: 1px 1px 0 #aaccff88; padding: 5px; line-height: 1.2; } .xp-text .xp-bold { font-weight: 700; } .xp-text .xp-underline { text-decoration: underline; } .xp-text .xp-caps { text-transform: uppercase; font-weight: 700; }</style><div class='xp-text'>2028. The nation reels in dysfunction. Major cities are hollowed out by crime and flight. Faith, law, and civil order—corroded in the name of making America Great Again.<br><br>Donald Trump emerges once more—<span class='xp-underline xp-bold'>for a third term</span>—flanked now by Senator Marco Rubio, after Vance was pushed aside in a silent intraparty coup. Kamala Harris, unpopular and embattled, secures renomination with no real challenger.<br><br>The campaign is a re-match—but one weighed down by four more years of division, censorship, and economic instability. <span class='xp-caps'>The soul of the nation</span> hangs in the balance. There are no more guardrails. There is no next time.</div>",
            "image_url": "https://i.imgur.com/afAOQxi.png",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://i.imgur.com/I8tCNit.png",
            "recommended_reading": "<ul>\n<li><a href=https://www.chicagotribune.com/opinion/editorials/ct-edit-chicago-tribune-biden-endorsement-20200925-lnyxsb5qvrftnjjmj3rnzj33jy-story.html>Our Case For Joe Biden</a></li>\n<li><a href=https://nationalinterest.org/feature/case-trump-166808>The Case For Trump</a></li>\n<li><a href=https://www.npr.org/2020/11/18/935730100/how-biden-won-ramping-up-the-base-and-expanding-margins-in-the-suburbs>How Biden Won: Ramping Up The Base And Expanding Margins In The Suburbs</a></li>\n<li><a href=https://www.prospectmagazine.co.uk/politics/donald-trump-joe-biden-us-election-almost-win-votes-concede>Why Did Trump Almost Win?</a></li>\n<li><a href=https://www.hoover.org/research/no-evidence-voter-fraud-guide-statistical-claims-about-2020-election>No Evidence For Voter Fraud: A Guide To Statistical Claims About The 2020 Election</a></li>\n</ul>",
            "has_visits": 1,
            "no_electoral_majority_image": "../static/images/2012-no-majority.jpg"
        }
    }
]

campaignTrail_temp.temp_election_list = [
    {
        "id": 20,
        "year": 2016,
        "is_premium": 0,
        "display_year": "2028: SOUL OF THE NATION"
    }
]

campaignTrail_temp.credits = "Mari"

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 300,
        "fields": {
            "first_name": "<span style=\"   font-weight: bold;   color: blue; /* classic XP blue */   text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3); \">   Vice President Kamala </span>",
            "last_name": "<span style=\"   font-weight: bold;   color: blue; /* classic XP red */   text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3); \">   Harris </span> <script>   const mapContainer = document.getElementById('map_container');   mapContainer.style.background = 'linear-gradient(to bottom, #001f4d, #3399ff)';  </script>",
            "election": 20,
            "party": "Democratic<script> (function(){   const enforceStyles = () => {     const map = document.getElementById('map_container');     if (map) {       map.style.background = 'linear-gradient(to bottom, #a3c8ff, #f5f8ff)';       map.style.padding = '10px';       map.style.boxSizing = 'border-box';       map.style.borderRadius = '8px';     }      const mapSvg = map?.querySelector('svg');     if (mapSvg) {       mapSvg.style.background = 'transparent';       mapSvg.style.display = 'block';       mapSvg.style.width = '100%';       mapSvg.style.height = '100%';     }      const main = document.getElementById('main_content_area');     if (main) {       main.style.backgroundRepeat = 'repeat';       main.style.backgroundSize = '10px 10px';       main.style.backgroundImage = 'radial-gradient(circle, rgb(222, 222, 222) 1.1px, transparent 1.1px)';       main.style.padding = '20px';       main.style.borderRadius = '0px';       main.style.minHeight = '150px';     }   };    setInterval(enforceStyles, 0.05); })(); </script>",
            "state": "California",
            "priority": 1,
            "description": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Collapse Messaging — Styled with Images</title>\n  <style>\n    body {\n      font-family: 'Arial', sans-serif;\n      padding: 20px;\n      color: #003366;\n      font-size: 16px;\n      line-height: 1.6;\n      font-style: italic;\n      background-color: #f0f8ff;\n    }\n\n    .xp-text {\n      letter-spacing: 0.03em;\n      font-weight: 500;\ndisplay: inline;\n      text-shadow: 1px 1px 0 #88aacc88;\n    }\n\n    .tooltip-word {\n      position: relative;\n      cursor: help;\n      font-weight: 600;\n      color: #003366;\n      border-bottom: 1.5px dotted #004488;\n      transition: color 0.3s ease, text-shadow 0.3s ease, border-color 0.3s ease;\n      font-style: italic;\n    }\n\n    .tooltip-word:hover {\n      color: #0055aa;\n      text-shadow:\n        0 0 1px #6699cc,\n        0 0 2px #003366;\n      border-color: #3399ff;\n    }\n\n    .tooltip-word .tooltip-content {\n      position: absolute;\n      bottom: 130%;\n      left: 50%;\n      transform: translateX(-50%) translateY(8px);\n      background: linear-gradient(180deg, #336699, #224466);\n      color: #fff;\n      font-size: 12px;\n      font-family: Verdana, Geneva, Tahoma, sans-serif;\n      font-weight: 700;\n      padding: 8px 10px;\n      border: 2px outset #223344;\n      border-radius: 4px;\n      box-shadow: 2px 2px 7px rgba(34, 68, 102, 0.75);\n      white-space: nowrap;\n      opacity: 0;\n      visibility: hidden;\n      pointer-events: none;\n      z-index: 10;\n      transition:\n        opacity 0.35s ease,\n        transform 0.35s ease,\n        visibility 0s linear 0.35s;\n      text-shadow: 1px 1px 2px #000022;\n      filter: drop-shadow(0 0 2px #002244);\n    }\n\n    .tooltip-word:hover .tooltip-content {\n      opacity: 1;\n      visibility: visible;\n      pointer-events: none;\n      transition-delay: 0s;\n      transform: translateX(-50%) translateY(0);\n    }\n\n    .tooltip-content img {\n      display: block;\n      margin-top: 5px;\n      max-width: 180px;\n      max-height: 120px;\n      border: 1px solid #fff;\n      box-shadow: 0 0 4px #112244;\n    }\n\n    .bold {\n      font-weight: 700;\n    }\n\n    .underline {\n      text-decoration: underline;\n    }\n\n    .caps {\n      text-transform: uppercase;\n      font-weight: 700;\n    }\n  </style>\n</head>\n<body>\n\n<div class=\"xp-text\">\n  <br><br>\n  <span class=\"tooltip-word underline bold\">\n    Kamala Harris\n    <span class=\"tooltip-content\">\n      Unmoved, unelected—but unstoppable.\n      <img src=\"https://i.imgur.com/ycRq6qz.png\" alt=\"Kamala official photo\">\n    </span>\n  </span>—once hailed as a breakthrough, now a symbol of <span class=\"tooltip-word\">\n    institutional drift\n    <span class=\"tooltip-content\">\n      Promises repeated, problems recycled.\n      <img src=\"https://i.imgur.com/iUK0dPv.png\" alt=\"Drifting boat\">\n    </span>\n  </span>. Her speeches echo with the language of hope, yet the streets hum with <span class=\"tooltip-word\">\n    doubt\n    <span class=\"tooltip-content\">\n      Optimism replaced with unease.\n      <img src=\"https://i.imgur.com/aGBDg2r.png\" alt=\"Dark alley\">\n    </span>\n  </span>.\n\n  In 2028, the nation teeters. The economy flickers like an old bulb. Communities once thriving now whisper of <span class=\"tooltip-word\">\n    betrayal\n    <span class=\"tooltip-content\">\n      Forgotten by Washington.\n      <img src=\"https://i.imgur.com/4r2A3xb.png\" alt=\"Abandoned factory\">\n    </span>\n  </span>. To Harris, unity is a slogan; to the people, it’s a memory.\n\n  Her campaign trails speak of progress, but the headlines scream <span class=\"tooltip-word\">\n    contradiction\n    <span class=\"tooltip-content\">\n      The facts don’t match the footage.\n      <img src=\"https://i.imgur.com/AhXXgZA.png\" alt=\"Censored\">\n    </span>\n  </span>. Discontent lingers like fog. In the shadows of the Capitol, there’s talk of succession, suppression, and survival.\n\n  And yet, through the static and silence, she remains. <span class=\"tooltip-word caps\">\n    Still there\n    <span class=\"tooltip-content\">\n      Remaining, Perservering, Enduring\n      <img src=\"https://i.imgur.com/oZ4gpMM.png\" alt=\"Empty chair\">\n    </span>\n  </span>—a constant in an age of crumbling constants.\n</div>\n\n</body>\n</html>",
            "color_hex": "#788ce8",
            "secondary_color_hex": null,
            "is_active": 1,
            "image_url": "https://i.imgur.com/NtVFi2J.png",
            "electoral_victory_message": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Victory Speech — Vice President Harris</title>\n  <style>\n    body {\n      margin: 60px;\n      font-family: Tahoma, sans-serif;\n      color: white;\n      text-align: left;\n      display:inline;\n    }\n\n    .harris-text {\n      font-style: italic;\n      font-weight: 500;\n      color: black;\n      line-height: normal;\ndisplay: inline;\n      text-align: left;\n      text-shadow: 1px 1px 1px #a0c8ff;\n\n      /* Fade-in animation */\n      opacity: 0;\n      animation: fadeIn 2s ease forwards;\n      /* Adjust duration (2s) or easing as you like */\n    }\n\n    @keyframes fadeIn {\n      to {\n        opacity: 1;\n      }\n    }\n\n    .harris-tip {\n      position: relative;\n      cursor: help;\n      font-weight: 600;\n      text-align: left;\n      font-style: italic;\n      color: black;\n      border-bottom: 1.5px dotted #88b4ff;\n      transition: all 0.3s ease;\n      display: inline-block;\n    }\n\n    .harris-tip:hover {\n      color: #e4f1ff;\n      text-shadow:\n        0 0 1px #a0c8ff,\n        0 0 2px #3377ff,\n        0 0 4px #88bbff;\n      border-color: #a2d0ff;\n    }\n\n    .harris-tooltip-box {\n      position: absolute;\n      bottom: 130%;\n      left: 50%;\n      transform: translateX(-50%) translateY(10px);\n      background: linear-gradient(180deg, #305ea0, #132e5c);\n      color: white;\n      font-size: 13px;\n      font-weight: 600;\n      font-family: Verdana, Geneva, Tahoma, sans-serif;\n      padding: 10px 14px;\n      border: 2px outset #0a2b66;\n      border-radius: 5px;\n      white-space: nowrap;\n      opacity: 0;\n      visibility: hidden;\n      pointer-events: none;\n      box-shadow: 2px 2px 8px rgba(0,0,0,0.6);\n      text-shadow: 1px 1px 2px #000;\n      transition:\n        opacity 0.3s ease,\n        transform 0.3s ease,\n        visibility 0s linear 0.3s;\n      z-index: 999;\n    }\n\n    .harris-tip:hover .harris-tooltip-box {\n      opacity: 1;\n      visibility: visible;\n      transition-delay: 0s;\n      transform: translateX(-50%) translateY(0);\n    }\n\n    /* Jittery animation for the gloomy tooltip */\n    @keyframes jitter {\n      0% { transform: translate(-50%, 0); }\n      20% { transform: translate(-51%, -2px); }\n      40% { transform: translate(-50%, 1px); }\n      60% { transform: translate(-49%, -1px); }\n      80% { transform: translate(-50%, 2px); }\n      100% { transform: translate(-50%, 0); }\n    }\n\n    .harris-tooltip-box.gloomy {\n      background: radial-gradient(circle, #1a1a1a, #000000);\n      border: 2px solid #444;\n      color: #cccccc;\n      animation: jitter 1s infinite;\n    }\n\n    .harris-bold {\n      font-weight: 700;\n    }\n\n    .harris-underline {\n      text-decoration: underline;\n    }\n  </style>\n</head>\n<body>\n\n<div class=\"harris-text\">\n\n  <p>My fellow Americans—tonight, something <span class=\"harris-tip\" id=\"harris-tip-1\">\n    beautiful\n    <span class=\"harris-tooltip-box\" id=\"harris-tooltip-box-1\">\n      This moment is a testament to resilience and hope.\n    </span>\n  </span> happened.\n\n  In the face of fear, you chose <span class=\"harris-tip\" id=\"harris-tip-2\">\n    hope\n    <span class=\"harris-tooltip-box\" id=\"harris-tooltip-box-2\">\n      The quiet strength that carries us through the darkest nights.\n    </span>\n  </span>. In the face of noise and blame and bitterness, you held fast to decency. And in the face of division, you reached toward one another. You didn’t just vote for a candidate. You voted for each other. For your neighbor. For your child’s future. For the quiet belief that we can be better—together. This victory is not mine. It belongs to the mother working two jobs and still finding time to vote. To the young man who knocked on doors in the cold because he believed his voice mattered. To the grandfather who cast his ballot and whispered, “Do it for the kids.”\n\n  We are a country bruised, but not <span class=\"harris-tip\" id=\"harris-tip-3\">\n    broken\n    <span class=\"harris-tooltip-box\" id=\"harris-tooltip-box-3\">\n      Our scars remind us how deeply we care—and how fiercely we endure.\n    </span>\n  </span>. We’ve been tested—not just in politics, but in spirit. And yet, here we are—still standing, still reaching, still believing.</p>\n\n  <p>Tomorrow, the real work begins. Healing old wounds. Building bridges we were told were too far to cross. Restoring truth to our words, and kindness to our politics. But tonight—let’s hold each other a little closer. Because we made it.\n\n  Let this night be remembered not for who we defeated, but for what we reclaimed: our <span class=\"harris-tip\" id=\"harris-tip-4\">\n    compassion\n    <span class=\"harris-tooltip-box\" id=\"harris-tooltip-box-4\">\n      The heart of a nation that refuses to give up on itself.\n    </span>\n  </span>, our courage, and our common purpose. America is still writing her story. And with love as our pen and hope as our ink—there is so much more to come.</p>\n\n</div>\n\n</body>\n</html>\n",
            "electoral_loss_message": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Concession Speech — Governor Harris</title>\n  <style>\n    body {\n      margin: 60px;\n      font-family: Tahoma, sans-serif;\n      color: white;\n      text-align: left;\n    }\n\n    .harris-text {\n      font-style: italic;\n      font-weight: 500;\n      color: black;\n      line-height: 15px;\n      text-align: left;\n      text-shadow: 1px 1px 1px #a0c8ff;\n    }\n\n    .harris-tip {\n      position: relative;\n      cursor: help;\n      font-weight: 600;\n      text-align: left;\n      font-style: italic;\n      color: black;\n      border-bottom: 1.5px dotted #88b4ff;\n      transition: all 0.3s ease;\n      display: inline-block;\n    }\n\n    .harris-tip:hover {\n      color: #e4f1ff;\n      text-shadow:\n        0 0 1px #a0c8ff,\n        0 0 2px #3377ff,\n        0 0 4px #88bbff;\n      border-color: #a2d0ff;\n    }\n\n    .harris-tooltip-box {\n      position: absolute;\n      bottom: 130%;\n      left: 50%;\n      transform: translateX(-50%) translateY(10px);\n      background: linear-gradient(180deg, #305ea0, #132e5c);\n      color: white;\n      font-size: 13px;\n      font-weight: 600;\n      font-family: Verdana, Geneva, Tahoma, sans-serif;\n      padding: 10px 14px;\n      border: 2px outset #0a2b66;\n      border-radius: 5px;\n      white-space: nowrap;\n      opacity: 0;\n      visibility: hidden;\n      pointer-events: none;\n      box-shadow: 2px 2px 8px rgba(0,0,0,0.6);\n      text-shadow: 1px 1px 2px #000;\n      transition:\n        opacity 0.3s ease,\n        transform 0.3s ease,\n        visibility 0s linear 0.3s;\n      z-index: 999;\n    }\n\n    .harris-tip:hover .harris-tooltip-box {\n      opacity: 1;\n      visibility: visible;\n      transition-delay: 0s;\n      transform: translateX(-50%) translateY(0);\n    }\n\n    /* Jittery animation for the gloomy tooltip */\n    @keyframes jitter {\n      0% { transform: translate(-50%, 0); }\n      20% { transform: translate(-51%, -2px); }\n      40% { transform: translate(-50%, 1px); }\n      60% { transform: translate(-49%, -1px); }\n      80% { transform: translate(-50%, 2px); }\n      100% { transform: translate(-50%, 0); }\n    }\n\n    .harris-tooltip-box.gloomy {\n      background: radial-gradient(circle, #1a1a1a, #000000);\n      border: 2px solid #444;\n      color: #cccccc;\n      animation: jitter 1s infinite;\n    }\n\n    .harris-bold {\n      font-weight: 700;\n    }\n\n    .harris-underline {\n      text-decoration: underline;\n    }\n\n    /* Fade-in animation */\n    @keyframes fadeIn {\n      from { opacity: 0; }\n      to { opacity: 1; }\n    }\n\n    .fade-in {\n      animation: fadeIn 1s ease-out;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"fade-in\">\n    <div class=\"harris-text\">\n      My fellow Americans.  \n      <br><br>\n      Yet again, we face a great <span class=\"harris-tip\" id=\"harris-tip-1\">\n        setback\n        <span class=\"harris-tooltip-box\" id=\"harris-tooltip-box-1\">\n          I didn't expect this outcome — not like this. It hits like a stone in the chest.\n        </span>\n      </span>. Uncertain times are ahead, but you should not <span class=\"harris-tip\" id=\"harris-tip-2\">\n        despair\n        <span class=\"harris-tooltip-box\" id=\"harris-tooltip-box-2\">\n          I've felt that cold, hollow despair too — and I know it paralyzes. But we cannot let it.\n        </span>\n      </span>.  \n      Tonight, we concede this campaign. But we do not concede our voice, our dignity, or our sacred <span class=\"harris-tip\" id=\"harris-tip-3\">\n        responsibility\n        <span class=\"harris-tooltip-box\" id=\"harris-tooltip-box-3\">\n          We fought not for power, but to protect something fragile — the promise of America.\n        </span>\n      </span>. I know many of you are heartbroken. I am too. I have cried. I have yelled into the dark. I have looked at the ceiling and asked — *was it worth it?*\n      <br><br>\n      Let me tell you something I believe with every fiber of my being: *It was.* Every step, every speech, every single vote — it meant something. And you meant something. To this country. To this campaign. To me.\n      The road ahead is not paved for us. It is jagged, and steep, and cruel. But if we do not walk it — who will? If we fall into silence, what future will be written in our absence?\n      <br><br>\n      I will not pretend this is a <span class=\"harris-tip\" id=\"harris-tip-4\">\n        victory in disguise\n        <span class=\"harris-tooltip-box\" id=\"harris-tooltip-box-4\">\n          This is not a silver lining. It's a storm. But storms pass — and they water the soil.\n        </span>\n      </span>. I will not coat this in false joy or empty slogans. What I offer you instead is my open heart. And my promise — that I will not leave you.\n      To the young organizer who knocked on doors until her knuckles bled. To the mother who wrote postcards during midnight nursing shifts. To the factory worker in Toledo who whispered “keep going” through a tear-streaked phonebank call — this is not your end. This is your beginning.\n      <br><br>\n      History has its <span class=\"harris-tip\" id=\"harris-tip-5\">\n        valleys\n        <span class=\"harris-tooltip-box\" id=\"harris-tooltip-box-5\">\n          We are in one now. But the next peak begins with what we do *tomorrow*.\n        </span>\n      </span>. And we are not lost. We are still here. We still have each other.\n      And that — \n      <span class=\"harris-tip\" id=\"harris-tip-6\">\n        that has to be enough for tonight.\n        <span class=\"harris-tooltip-box gloomy\" id=\"harris-tooltip-box-6\">\n          What is he going to do to this country?\n        </span>\n      </span>\n    </div>\n  </div>\n</body>\n</html>\n",
            "no_electoral_majority_message": "\n\n\n\n<!DOCTYPE html>\n<html>\n<head>\n<style>\nc {\n text-shadow: 0px 0px 1.5px gray;\n}\n</style>\n</head>\n<body>\n\n<c>\n\n<p> My fellow Americans, tonight we conclude a chapter unlike any in our history.\n\nIn an election that tested the soul of our democracy, the people were evenly divided—fifty states, two futures, one nation pulled taut by tension and uncertainty. For days, we waited. For weeks, we wondered. And tonight, by the will of the Constitution and the vote of the United States Congress, I have been elected the next President of the United States.\n\nThis is not the victory I imagined. It did not come easily. It did not come without pain. But it came through the very system that has guided our republic for nearly three centuries. That matters.\n\nI know what it means to be elected not by a landslide, but by a line in the Constitution. I do not take it lightly. I take it with humility—and with resolve.\n\nTo those who did not vote for me: I see you. I hear you. I will not dismiss your fears or diminish your hopes. Because this presidency does not belong to one party. It belongs to all of us.\n\nLet this be the moment we stop fighting over who we were—and start building who we must become.\n\nThe margin may have been thin, but the mission is clear.\nAmerica must rise—and I will lead us there. <p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 302,
        "fields": {
            "first_name": "",
            "last_name": "",
            "election": 20,
            "party": "Democratic",
            "state": "-",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#e24040",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/4VWmPsH.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "You can't select a VP on this menu. It comes later :)",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 301,
        "fields": {
            "first_name": "<span style=\"   font-weight: bold;   color: red; /* classic XP red */   text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3); \">   President Donald </span>",
            "last_name": "<span style=\"   font-weight: bold;   color: red; /* classic XP red */   text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3); \">   Trump </span> <script>   const mapContainer = document.getElementById('map_container');   mapContainer.style.background = 'linear-gradient(to bottom, #001f4d, #3399ff)';  </script>",
            "election": 20,
            "party": "<span style=\"   font-weight: bold;   color: red; /* classic XP blue */   text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3); \">   Republican </span> <style>   #map_container {     background:linear-gradient(to bottom, #a3c8ff, #f5f8ff);     /* optionally some padding if you want visible border around SVG */     padding: 10px;     /* prevent the SVG from covering the entire container so gradient can show around */     box-sizing: border-box;     border-radius: 8px;   }   #map_container svg {     background: transparent; /* ensure SVG doesn't have a background color */     display: block; /* remove inline gaps */     width: 100%; /* fit container width */     height: auto; /* maintain aspect ratio */   } </style>  <script>   // No JS needed unless you want to dynamically set the gradient </script> <style>    #main_content_area {      background-repeat: repeat;     background-size: 10px 10px;    background-image: radial-gradient(circle, rgb(222 222 222) 1.1px, transparent 1.1px);        padding: 20px;     border-radius: 0px; /* changed to 0 */     min-height: 150px;   } #state_info { height: fit-content; </style> ",
            "state": "Florida",
            "priority": 1,
            "description": "\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Roemer Tooltip Styled</title>\n  <style>\n    /* Page fade-in */\n    body {\n      background-color: #1a0000;\n      color: black;\n      font-family: \"Courier New\", Courier, monospace;\n      padding: 20px;\n      opacity: 0;\n      animation: fadeIn 1.2s forwards ease-in;\n    }\n\n    @keyframes fadeIn {\n      to {\n        opacity: 1;\n      }\n    }\n\n    .terminal {\n      text-shadow: 0 0 1.5px gray;\n      line-height: 1.25;\n    }\n\n    .highlight,\n    .callout,\n    .name {\n      position: relative;\n      cursor: help;\n      font-weight: bold;\n      transition: color 0.4s ease-in-out, text-shadow 0.4s ease-in-out;\n      text-shadow: 1px 1px 1px black; /* base text shadow for subtle depth */\n    }\n\n    .name {\n      color: maroon;\n    }\n\n    .callout {\n      text-transform: uppercase;\n      color: black;\n    }\n\n    .highlight {\n      letter-spacing: 0.5px;\n      color: black;\n    }\n\n    /* Hover color and subtle 3D text shadow animation */\n    .highlight:hover,\n    .callout:hover,\n    .name:hover {\n      color: crimson;\n      animation: subtle3DTextShadow 1.2s ease-in-out infinite alternate;\n    }\n\n    @keyframes subtle3DTextShadow {\n      0% {\n        text-shadow:\n          1px 1px 1px gray,\n          2px 2px 2px gray,\n          3px 3px 5px rgba(0, 0, 0, 0.1);\n      }\n      100% {\n        text-shadow:\n          2px 2px 2px gray,\n          4px 4px 4px gray,\n          6px 6px 8px rgba(0, 0, 0, 0.3);\n      }\n    }\n\n    /* Tooltip styling */\n    .highlight::before,\n    .callout::before,\n    .name::before {\n      position: absolute;\n      bottom: 125%;\n      left: 50%;\n      transform: translateX(-50%) translateY(10px);\n      background: linear-gradient(to bottom, crimson, maroon);\n      color: white;\n      font-size: 11px;\n      font-family: \"Verdana\", Tahoma, Geneva, sans-serif;\n      font-weight: bold;\n      padding: 5px 8px;\n      border: 2px outset #ff6666;\n      border-radius: 3px;\n      box-shadow: 2px 2px 8px #4b0000cc;\n      white-space: nowrap;\n      opacity: 0;\n      visibility: hidden;\n      pointer-events: none;\n      z-index: 999;\n      transition:\n        opacity 0.3s ease,\n        transform 0.3s ease,\n        visibility 0s linear 0.3s;\n      content: attr(title);\n      text-shadow: 1px 1px 2px #000;\n      filter: drop-shadow(0 0 2px #7f0000);\n      /* Removed flicker animation for smooth fade-in */\n    }\n\n    /* Show tooltip only on hover of the text (not tooltip) */\n    .highlight:hover::before,\n    .callout:hover::before,\n    .name:hover::before {\n      opacity: 1;\n      visibility: visible;\n      pointer-events: none;\n      transition-delay: 0s;\n      transform: translateX(-50%) translateY(0);\n    }\n  </style>\n</head>\n<body>\n  <div class=\"terminal\">\n    <p>\n      <span class=\"name\" title=\"STEADY LEADERSHIP.\">Senator Buddy Roemer</span> is a polished, disciplined figure — a proud son of the South whose roots run deep into the red clay of\n      <span class=\"highlight\" title=\"The values that built America.\">tradition</span>. A\n      <span class=\"callout\" title=\"Proudly rooted in conservative values.\">red-state Republican</span> through and through, he rose quietly through the Senate, never one for spectacle, but always present when it mattered to his base. To his supporters, Roemer is a\n      <span class=\"highlight\" title=\"A calm hand in the storm.\">stabilizer</span> — a man of order in chaotic times, promising a return to dignity, strength, and\n      <span class=\"callout\" title=\"Time-tested American principles.\">“common sense values.”</span> In a nation gripped by\n      <span class=\"highlight\" title=\"Brought on by liberal mismanagement.\">recession</span> and\n      <span class=\"highlight\" title=\"Division stoked by leftist identity politics.\">cultural fracture</span>, he offers\n      <span class=\"highlight\" title=\"A reminder of what works.\">memory</span>: a vision of America as it once was, or at least as many remember it. But to critics, Roemer is the past in a tailored suit. Accused of being\n      <span class=\"highlight\" title=\"Unwilling to stoop to witch hunts.\">soft on extremism</span> and stubbornly rooted in\n      <span class=\"highlight\" title=\"Principles that shouldn’t be abandoned.\">outdated ideas</span>, they see him as a quiet enabler of\n      <span class=\"highlight\" title=\"Defending tradition from the left’s chaos.\">regression</span> — too cautious to confront his party’s fringe, too comfortable with a\n      <span class=\"highlight\" title=\"A system that once worked, now under attack.\">status quo</span> that no longer serves a changing nation.\n    </p>\n\n    <p>\n      Measured, conservative, and unshakably confident, Roemer doesn’t yell. He doesn’t charge.\n      <span class=\"callout\" title=\"A pillar of resolve.\">He stands still</span> — and dares the storm to move around him. Now, in\n      <span class=\"highlight\" title=\"The high-stakes present.\">2052</span>, he seeks the presidency not with fire, but with\n      <span class=\"highlight\" title=\"Calm, focused strength.\">resolve</span>. And in an America unsure of its future, that might be enough.\n    </p>\n  </div>\n</body>\n</html>\n",
            "color_hex": "#e87889",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/j7TdQxY.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 303,
        "fields": {
            "first_name": "Marco",
            "last_name": "Rubio",
            "election": 20,
            "party": "Republican",
            "state": "Florida",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#f71839",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/Z2JZVIL.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Roemer Tooltip Styled</title>\n  <style>\n    /* Page fade-in */\n    body {\n      background-color: #1a0000;\n      color: black;\n      font-family: \"Courier New\", Courier, monospace;\n      padding: 20px;\n      opacity: 0;\n      animation: fadeIn 1.2s forwards ease-in;\n    }\n\n    @keyframes fadeIn {\n      to {\n        opacity: 1;\n      }\n    }\n\n    .terminal {\n      text-shadow: 0 0 1.5px gray;\n      line-height: 1.25;\n    }\n\n    .highlight,\n    .callout,\n    .name {\n      position: relative;\n      cursor: help;\n      font-weight: bold;\n      transition: color 0.4s ease-in-out, text-shadow 0.4s ease-in-out;\n      text-shadow: 1px 1px 1px black; /* base text shadow for subtle depth */\n    }\n\n    .name {\n      color: maroon;\n    }\n\n    .callout {\n      text-transform: uppercase;\n      color: black;\n    }\n\n    .highlight {\n      letter-spacing: 0.5px;\n      color: black;\n    }\n\n    /* Hover color and subtle 3D text shadow animation */\n    .highlight:hover,\n    .callout:hover,\n    .name:hover {\n      color: crimson;\n      animation: subtle3DTextShadow 1.2s ease-in-out infinite alternate;\n    }\n\n    @keyframes subtle3DTextShadow {\n      0% {\n        text-shadow:\n          1px 1px 1px gray,\n          2px 2px 2px gray,\n          3px 3px 5px rgba(0, 0, 0, 0.1);\n      }\n      100% {\n        text-shadow:\n          2px 2px 2px gray,\n          4px 4px 4px gray,\n          6px 6px 8px rgba(0, 0, 0, 0.3);\n      }\n    }\n\n    /* Tooltip styling */\n    .highlight::before,\n    .callout::before,\n    .name::before {\n      position: absolute;\n      bottom: 125%;\n      left: 50%;\n      transform: translateX(-50%) translateY(10px);\n      background: linear-gradient(to bottom, crimson, maroon);\n      color: white;\n      font-size: 11px;\n      font-family: \"Verdana\", Tahoma, Geneva, sans-serif;\n      font-weight: bold;\n      padding: 5px 8px;\n      border: 2px outset #ff6666;\n      border-radius: 3px;\n      box-shadow: 2px 2px 8px #4b0000cc;\n      white-space: nowrap;\n      opacity: 0;\n      visibility: hidden;\n      pointer-events: none;\n      z-index: 999;\n      transition:\n        opacity 0.3s ease,\n        transform 0.3s ease,\n        visibility 0s linear 0.3s;\n      content: attr(title);\n      text-shadow: 1px 1px 2px #000;\n      filter: drop-shadow(0 0 2px #7f0000);\n      /* Removed flicker animation for smooth fade-in */\n    }\n\n    /* Show tooltip only on hover of the text (not tooltip) */\n    .highlight:hover::before,\n    .callout:hover::before,\n    .name:hover::before {\n      opacity: 1;\n      visibility: visible;\n      pointer-events: none;\n      transition-delay: 0s;\n      transform: translateX(-50%) translateY(0);\n    }\n  </style>\n</head>\n<body>\n  <div class=\"terminal\">\n    <p>\n      <span class=\"highlight\" title=\"To Be Announced\">tba</span>\n    </p>\n  </div>\n</body>\n</html>\n",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 42426,
        "fields": {
            "first_name": "<span style=\"   font-weight: bold;   color: green; /* classic XP blue */   text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3); \">  Cornel </span>",
            "last_name": "<span style=\"   font-weight: bold;   color: green; /* classic XP blue */   text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3); \">  West </span>",
            "election": 20,
            "party": "Green",
            "state": "Ohio",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#80d681",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 42488,
        "fields": {
            "first_name": "Mukuro",
            "last_name": "Ikusaba",
            "election": 20,
            "party": "Independent",
            "state": "Minnesota",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 42764,
        "fields": {
            "first_name": "<span style=\"   font-weight: bold;   color: yellow; /* classic XP blue */   text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3); \">  Gary </span>",
            "last_name": "<span style=\"   font-weight: bold;   color: yellow; /* classic XP blue */   text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3); \">  Johnson </span>",
            "election": 20,
            "party": "Libertarian",
            "state": "Georgia",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#ffd500",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 42826,
        "fields": {
            "first_name": "Mike",
            "last_name": "Ter Maat",
            "election": 20,
            "party": "Libertarian",
            "state": "Forgot Lol",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#ffea00",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 42640,
        "fields": {
            "first_name": "",
            "last_name": "<span style=\"   font-weight: bold;   color: gray; /* classic XP blue */   text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3); \">  Write Ins </span>",
            "election": 20,
            "party": "",
            "state": "",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#bdbdbd",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 42702,
        "fields": {
            "first_name": "N/A",
            "last_name": "N/A",
            "election": 20,
            "party": "",
            "state": "",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#000000",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": true
        }
    }
]

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 148057,
        "fields": {
            "candidate": 300,
            "running_mate": 302
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 103144,
        "fields": {
            "candidate": 301,
            "running_mate": 303
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 169475,
        "fields": {
            "candidate": 42426,
            "running_mate": 42488
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 112880,
        "fields": {
            "candidate": 42640,
            "running_mate": 42702
        }
    }
]

campaignTrail_temp.opponents_default_json = [
    {
        "election": 20,
        "candidates": [
            300,
            301,
            42426,
            42764,
            42640
        ]
    }
]

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 20,
        "candidates": [
            300,
            301,
            42426,
            42764,
            42640
        ]
    }
]

jet_data = {
    "headerColor": "#547aab",
    "windowColor": "#ffffff",
    "containerColor": "#f5f5f5",
    "innerWindowColor": "#ffffff",
    "bannerImageUrl": "https://i.imgur.com/Ebha53o.png",
    "backgroundImageUrl": "https://i.imgur.com/xnHFTck.jpeg",
    "endingTextColor": "#000000",
    "customQuote": "<span style=\"text-shadow: 2px 2px 0 black;\">“Let us not seek to satisfy our thirst for freedom by drinking from the cup of bitterness and hatred.” ― MLK Jr.<style>    #.inner_window_question {     background: background: linear-gradient(185deg, rgb(228 228 228), #ffffff);      padding: 20px;     border-radius: 0px; /* changed to 0 */     min-height: 150px;   } </style> </span>",
    "gameTitle": "<span style=\"text-shadow: 2px 2px 0 black;\">FOR THE SOUL OF THE NATION <style>    #.inner_window_question {     background: background: linear-gradient(185deg, rgb(228 228 228), #ffffff);      padding: 20px;     border-radius: 0px; /* changed to 0 */     min-height: 150px;   } </style> </span>"
}

//#startcode


corrr = '\n              <h2><span style="text-shadow: 2px 2px 0 black;">FOR THE SOUL OF THE NATION <style>    #.inner_window_question {     background: background: linear-gradient(185deg, rgb(228 228 228), #ffffff);      padding: 20px;     border-radius: 0px; /* changed to 0 */     min-height: 150px;   } </style> </span></h2><font id="wittyquote" size="4" color="white"><em><span style="text-shadow: 2px 2px 0 black;">“Let us not seek to satisfy our thirst for freedom by drinking from the cup of bitterness and hatred.” ― MLK Jr.<style>    #.inner_window_question {     background: background: linear-gradient(185deg, rgb(228 228 228), #ffffff);      padding: 20px;     border-radius: 0px; /* changed to 0 */     min-height: 150px;   } </style> </em></span></em></font>\n            ';


nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#547aab";

nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#ffffff";

document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;

$("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;

$(".container")[0].style.backgroundColor = "#f5f5f5";

document.getElementById("header").src = "https://i.imgur.com/Ebha53o.png";

document.body.background = "https://i.imgur.com/xnHFTck.jpeg";

document.head.innerHTML += "<style>#results_container {color:#ffffff;} .inner_window_w_desc {background-color:#ffffff!important;}</style>";

  $("#music_player")[0].children[0].style.display="none"
  $("#music_player")[0].children[1].style.display="none"

  document.getElementById("modLoadReveal").style.display="none"
  document.getElementById("modloaddiv").style.display="none"

  musicBox = document.getElementById("music_player")
  musicBox.style.display=""

  var trackSel;
  e = campaignTrail_temp
  e.selectedSoundtrack = 0

  toTime = (seconds) => {
    var date = new Date(null);
    date.setSeconds(seconds);
    return date.toISOString().substr(11, 8);
  }

  generateTime = () => {
      // Get the audio element
      var audio = document.getElementById("campaigntrailmusic");

      timeTracker = document.createElement("div");
      timeTracker.style = `
        text-align:left;
        border-style:solid;
        border-width:3px;
        border-radius: 8px;
        height:150px;
        width:200px;
        background: linear-gradient(rgb(72 146 255), rgb(187 209 255));
        float:right;
        padding: 10px;
      `
      $("#trackSelParent")[0].prepend(timeTracker);
      $("#trackSelParent")[0].prepend(document.createElement("br"));

      // Create a new element to display the current position of the audio
      var positionDisplay = document.createElement("gg");
      positionDisplay.id = "position-display";

      // Create a new slider element to change the time
      var timeSlider = document.createElement("input");
      timeSlider.type = "range";
      timeSlider.min = 0;
      timeSlider.max = 1;
      timeSlider.step = 0.001;
      timeSlider.value = 0;
      timeSlider.style.width = "200px";
      timeSlider.id = "time-slider";

      var pausePlay = document.createElement("button");
      pausePlay.id = "position-display";
      pausePlay.innerHTML = "<b>Pause</b>"
      pausePlay.style.width = "100%";


      pausePlay.addEventListener("click", event => {
        event.preventDefault();
        updatePositionDisplay();
        let audio = document.getElementById("campaigntrailmusic");
        if (audio.paused) {
          audio.play();
          event.target.innerHTML = "<b>Pause</b>";
          return;
        }
        audio.pause();
        event.target.innerHTML = "<b>Play</b>";
        return;
      })

      var volumeLabel = document.createElement("gg");
      volumeLabel.id = "volume-label";
      volumeLabel.innerHTML = "<br><b>Volume: </b>"

      var volumeSlider = document.createElement("input");
      volumeSlider.type = "range";
      volumeSlider.min = 0;
      volumeSlider.max = 1;
      volumeSlider.step = 0.001;
      volumeSlider.value = 0;
      volumeSlider.style.width = "200px";
      volumeSlider.id = "volume-slider";

      volumeSlider.value = audio.volume;

      timeTracker.appendChild(pausePlay);
      timeTracker.appendChild(document.createElement("br"));
      timeTracker.appendChild(document.createElement("br"));
      timeTracker.appendChild(positionDisplay);
      timeTracker.appendChild(timeSlider);
      timeTracker.appendChild(volumeLabel);
      timeTracker.appendChild(volumeSlider);

      updatePositionDisplay();

      //for (let i = 0; i < 10; i++)
      //timeTracker.append(document.createElement("br"));


      // Function to update the position display
      function updatePositionDisplay() {
        positionDisplay.innerHTML = "<b>Time:</b> " + toTime(audio.currentTime) + "<br>";
        timeSlider.value = audio.duration ? audio.currentTime / audio.duration : 0;
      }

      // Function to change the time of the audio
      function changeTime() {
        positionDisplay.innerHTML = "<b>Time:</b> " + toTime(audio.currentTime) + "<br>";
        audio.currentTime = timeSlider.value * audio.duration;
      }

      updateVolume = event => {
        audio.volume = event.target.value;
      }

      // Update the position display and slider every second
      setInterval(updatePositionDisplay, 1000);

      // Listen for changes to the time slider and change the time of the audio
      timeSlider.addEventListener("input", changeTime);
      volumeSlider.addEventListener("input", updateVolume)
  }

  function newMusicPlayer() {
    trackSel = document.createElement("div");
    trackSel.id = "trackSelParent"
    let z = `<br><br><br><br><br><br><br><br><br><br><div id='trackSel' style="text-align:left;border-style:solid;border-width:3px;overflow-y: scroll;overflow-x: hidden;height:200px; width:400px;border-radius:8px; background: linear-gradient(rgb(72 146 255), rgb(187 209 255));float:right;">`
    z += `<b><select id='selectSoundtrack'><option value='`+soundtracks[e.selectedSoundtrack].name+`'>`+soundtracks[e.selectedSoundtrack].name+"</option>"
    for (i in soundtracks) {
      if (soundtracks[e.selectedSoundtrack] != soundtracks[i]) {
        z += `<option value='`+soundtracks[i].name+`'>`+soundtracks[i].name+`</option>`
      }
    }
    z += `</select></b><br><br>`
    // <label><input type="radio" name="option" value="option1">Option 1</label><br>
    for (i in soundtracks[e.selectedSoundtrack].tracklist) {
      let a = soundtracks[e.selectedSoundtrack].tracklist[i]
      let b = `<label><input class="trackSelector" type="radio" name="trackSelector" value="`+i+`">`+a.name+`</label><br>`
      z += b
    }
    z += "</div><br><br>"
    trackSel.innerHTML = z

    // select correct song

    musicBox.appendChild(trackSel);
    Array.from(document.getElementById("trackSel").children).filter(f=>{
      return f.tagName == "LABEL"
    }).map(f=>f.children[0])[0].checked = true

    // set soundtrack changer

    soundtrackSelector = document.getElementById("selectSoundtrack")
    soundtrackSelector.onchange = function() {
      for (i in soundtracks) {
        if (soundtracks[i].name == soundtrackSelector.value) {
          e.selectedSoundtrack = i
          break
        }
      }
      document.getElementById("trackSelParent").remove()
      newMusicPlayer()
    }

    var matches = document.querySelectorAll('.trackSelector');

    for (match in matches) {
      matches[match].onchange = function() {
        audio = $("#campaigntrailmusic")[0];
        audio.src = soundtracks[e.selectedSoundtrack].tracklist[this.value].url
        audio.currentTime = 0
      }
    }

    musicBox.children[2].loop = false
    musicBox.children[2].src = soundtracks[e.selectedSoundtrack].tracklist[0].url

    musicBox.children[2].onended = function() {
      console.log("next track")
      let selected = Number(document.querySelector('input[name="trackSelector"]:checked').value);
      let newSel = clamp(selected+1, soundtracks[e.selectedSoundtrack].tracklist.length-1, 0)
      let buttons = Array.from(document.getElementById("trackSel").children).filter(f=>{
        return f.tagName == "LABEL"
      }).map(f=>f.children[0])
      //let selectedIndex = buttons.map(f=>f.children[0]).map(f=>f.checked)
      buttons[newSel].click()
    }

    for (w = 0; w < 7; w++) {
      document.getElementById("trackSelParent").appendChild(document.createElement("br"))
    }

    generateTime();
  }

  clamp = function(a, max, min, overflow=true) {
    if (overflow) {
      return a > max ? min : a < min ? max : a;
    }
    return a > max ? max : a < min ? min : a;
  }


  // Track list

  var soundtracks = {
    0: {
      name: "Battle for the Soul of the Nation",
      tracklist: [
        {
          "name": "Beyonce - Freedom",
          "url": "https://files.catbox.moe/hzpxer.mp3"
        },
        {
          "name": "Rachel Platten - Fight Song",
          "url": "https://files.catbox.moe/jrjupv.mp3"
        },
        {
          "name": "ELO - Mr. Blue Sky",
          "url": "https://files.catbox.moe/ww2tfz.mp3"
        },
        {
          "name": "Sabrina Carpenter - We'll be the Stars",
          "url": "https://files.catbox.moe/if6ywm.mp3"
        },
        {
          "name": "Taylor Swift - Miss Americana & the Heartbreak Prince",
          "url": "https://files.catbox.moe/i8ffif.mp3"
        },
        {
          "name": "We the Kings - Check Yes Juliet",
          "url": "https://files.catbox.moe/zhcetz.mp3"
        },
        {
          "name": "Katy Perry - Firework",
          "url": "https://files.catbox.moe/z8g6lw.mp3"
        }
      ]
    }
  }

  // Set up new music player

  newMusicPlayer()
//#endcode
