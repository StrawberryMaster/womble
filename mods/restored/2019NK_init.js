const banners = [
    "https://web.archive.org/web/20231212015154im_/https://cdn.discordapp.com/attachments/818130397706846242/1053524452492714076/nknewslady.png",
    "https://web.archive.org/web/20231212015154im_/https://cdn.discordapp.com/attachments/818130397706846242/1053526420132999178/art.jpg",
    "https://web.archive.org/web/20231212015154im_/https://cdn.discordapp.com/attachments/818130397706846242/1053525945937580103/Untitled736_20221216221713.png",
    "https://web.archive.org/web/20231212015154im_/https://cdn.discordapp.com/attachments/818130397706846242/1053526924284149830/Untitled736_20221216222117.png",
    "https://web.archive.org/web/20231212015154im_/https://media.discordapp.net/attachments/818130397706846242/1053528758117732372/kim.jpg"
];

const chosenBanner = banners[Math.floor(Math.random() * banners.length)];

campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 20,
        "fields": {
            "year": 2019,
            "summary": "<p>Election time has arrived once more in the Democratic People's Republic of Korea.</p><p>The Workers' Party of Korea is running a heated campaign to maintain dominance over the ever-changing landscape of True Korea. This election is rapidly becoming one of the most hotly contested elections in Korean history, and Chairman Kim Jong-un will need a miracle to hold on.</p>",
            "image_url": "https://3.bp.blogspot.com/-dzofg5oN_A8/Ub8aTaPU5vI/AAAAAAAAGAw/ZGAtTK8bAQQ/s1600/Flag+of+North+Korea.jpg",
            "winning_electoral_vote_number": 344,
            "advisor_url": "https://web.archive.org/web/20231212015154im_/https://cdn.discordapp.com/attachments/818130397706846242/1053522138641997875/advisors.png",
            "recommended_reading": "True Korea",
            "has_visits": 0,
            "no_electoral_majority_image": "../static/images/2012-no-majority.jpg"
        }
    }
];

campaignTrail_temp.temp_election_list = [
    {
        "id": 20,
        "year": 2019,
        "is_premium": 0,
        "display_year": "2019NK"
    }
];

campaignTrail_temp.credits = "<button onclick='credits()'>Various people</button>";

window.credits = function () {
    const creditsList = [
        "Coding:",
        "DecstarG#4326",
        "",
        "Writing team:",
        "kenshii#2663",
        "Lieutenant Dan Taylor#1715",
        "T3CHOX#1805",
        "Diamondy30901#0308",
        "NeoIntenew#7895",
        "Coke Lives Matter#9335",
        "mommew#2416",
        "Astronomical#3005",
        "Board667#8785",
        "astro#9407",
        "",
        "Images restored as part of the Womble Restoration Project"
    ];

    alert(creditsList.join("\n"));
};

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
            "question_count": 100,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
];

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 200,
        "fields": {
            "first_name": "The Fatherland",
            "last_name": "Front",
            "election": 20,
            "party": "Workers' Party",
            "state": "Pyongyang",
            "priority": 1,
            "description": "<p>The Fatherland Front is the name for the alliance of parties, led by the Workers' Party, which leads True Korea to this day. Coming from 72 parties, the Front has thinned in membership in recent years for various reasons. The Front, and its Secretary General Pak Myong-chol, are gearing up for a tough election this year.</p><p>Will True Korea stay the course?</p>",
            "color_hex": "#8e2929",
            "secondary_color_hex": "#8e2929",
            "is_active": 1,
            "image_url": "https://web.archive.org/web/20231212015154im_/https://cdn.discordapp.com/attachments/810034515334004766/1053526967376420904/worker_party.png",
            "electoral_victory_message": "<h3>the ending codes broke</h3><p>sorry uwu</p>",
            "electoral_loss_message": "<h3>the ending codes broke</h3><p>sorry uwu</p>",
            "no_electoral_majority_message": "<h3>the ending codes broke</h3><p>sorry uwu</p>",
            "description_as_running_mate": null,
            "candidate_score": 1.0,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 201,
        "fields": {
            "first_name": "",
            "last_name": "Unaffiliated",
            "election": 20,
            "party": "Unaffiliated",
            "state": "Pyongyang",
            "priority": 1,
            "description": "<p>I might make a proper underground NK opposition campaign after SoL is done. I'll think about it.</p>",
            "color_hex": "#8bb7b5",
            "secondary_color_hex": "#8bb7b5",
            "is_active": 0,
            "image_url": "../static/images/barack-obama-2012.jpg",
            "electoral_victory_message": "<h3>Congratulations! You have won the 2012 election.</h3><p>In spite of a hard-fought challenge from Mitt Romney, you have held on to the Presidency.</p><p>On the political front, it appears that your health care legislation that was passed in early 2010 will survive and go into effect. While the economy has not yet recovered as strongly as you hoped and promised, you will now have four more years to leave a strong legacy to your Democratic successor.</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 2012 election.</h3><p>In spite of your spirited defense, Mitt Romney has won the Presidency. Nearly two centuries after the ill-fated campaign of Joseph Smith, Romney will become America's first Mormon president.</p><p>On the political front, it appears that Romney will make a push for more tax cuts to revive the economy. He will also try to repeal your health care law. If your defeat was narrow enough, you may be able to attempt a comeback in 2016.</p>",
            "no_electoral_majority_message": "<h3>Sorry! You have lost in a squeaker.</h3><p>No candidate achieved a majority of the electoral votes, marking the first time this has happened since 1824. Unfortunately for you, the majority of U.S. states have Republican controlled congressional delegations, and they will cast their votes for Mitt Romney.</p><p>Given the incredibly close nature of the election, you can probably set your sights on a political comeback in 2016, if that is what you desire.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1.0,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 202,
        "fields": {
            "first_name": "Kim",
            "last_name": "Jong-un",
            "election": 20,
            "party": "Workers' Party",
            "state": "Pyongyang",
            "priority": 1,
            "description": null,
            "color_hex": "#8e2929",
            "secondary_color_hex": "#8e2929",
            "is_active": 0,
            "image_url": "https://web.archive.org/web/20231212015154im_/https://cdn.discordapp.com/attachments/810034515334004766/1053526966885679164/kim_jong_un.png",
            "electoral_victory_message": "<h3>the ending codes broke</h3><p>sorry uwu</p>",
            "electoral_loss_message": "<h3>the ending codes broke</h3><p>sorry uwu</p>",
            "no_electoral_majority_message": "<h3>the ending codes broke</h3><p>sorry uwu</p>",
            "description_as_running_mate": "<p>The respected Comrade Kim Jong-un is the General Secretary of the Workers’ Party of Korea, President of the State Affairs of the Democratic People’s Republic of Korea and Supreme Commander of the armed forces of the DPRK.</p>",
            "candidate_score": 1.0,
            "running_mate": true
        }
    }
];

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 106,
        "fields": {
            "candidate": 200,
            "running_mate": 202
        }
    }
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 20,
        "candidates": [
            200,
            201
        ]
    }
];

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 20,
        "candidates": [
            200,
            201
        ]
    }
];

campaignTrail_temp.modBoxTheme = {
    "header_color": "#b61713",
    "header_text_color": "#ffffff",
    "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
    "description_background_color": "#fafff0",
    "description_text_color": "#000000",
    "main_color": "#49271f",
    "secondary_color": "#943146",
    "secondary_hover_color": "#a45062",
    "scrollbar_color": "#943146 #49271f",
    "scrollbar_width": "auto",
    "image_border": "4px solid #ffffff",
    "ui_text_color": "#ffffff"
};

jet_data = {
    "headerColor": "#c60101",
    "headerTextColor": "#ffffff",
    "windowColor": "#873333",
    "containerColor": "#4f3131",
    "innerWindowColor": "#6b2323",
    "innerWindowTextColor": "#ffffff",
    "descriptionWindowColor": "#fafff0",
    "descriptionWindowTextColor": "#1a1111",
    "startButtonColor": "#c60101",
    "bannerImageUrl": chosenBanner,
    "backgroundImageUrl": "https://d.ibtimes.co.uk/en/full/1355835/north-korea-crowd.jpg?w=400",
    "gameTitle": "The Campaign Trail",
    "customQuote": "",
    "quoteTextColor": "#ffffff",
    "endingTextColor": "#1a1111"
};

//#startcode
function applyTheme(theme) {
    const gameHeader = document.querySelector(".game_header");
    if (gameHeader && theme.coloring_title) {
        gameHeader.style.backgroundColor = theme.coloring_title;
    }

    const gameWindow = document.getElementById("game_window");
    if (gameWindow && theme.coloring_window) {
        gameWindow.style.backgroundColor = theme.coloring_window;
    }

    const container = document.querySelector(".container");
    if (container && theme.coloring_container) {
        container.style.backgroundColor = theme.coloring_container;
    }

    const headerImg = document.getElementById("header");
    if (headerImg && theme.header_image) {
        headerImg.src = theme.header_image;
    }

    if (theme.body_background) {
        document.body.style.backgroundImage = `linear-gradient(rgba(45, 16, 16, 0.35), rgba(45, 16, 16, 0.45)), url("${theme.body_background}")`;
        document.body.style.backgroundPosition = "center";
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundAttachment = "fixed";
    }

    if (!document.getElementById("modStyles")) {
        const style = document.createElement("style");
        style.id = "modStyles";
        style.textContent = `
            #results_container { color: #ffffff; }
            #wittyquote { color: #ffffff; }
            .game_header h2 { color: #ffffff; }

            .inner_window_w_desc {
                background-color: #6b2323 !important;
                color: #ffffff;
            }
            .inner_window_w_desc h3, #credits {
                color: #ffffff;
            }
            .inner_window_front,
            .person_description_window,
            .election_description_window,
            .description_window_small {
                background-color: #fafff0 !important;
                color: #1a1111;
            }
            .campaign_trail_start_emphasis {
                background-color: #c60101 !important;
                color: #ffffff !important;
            }

            #game_window {
                border-color: #d9a441;
                position: relative;
                display: flex;
                flex-direction: column;
                min-height: 575px;
                height: auto;
                /* necessary so tooltips don't break */
                overflow-x: visible !important;
                overflow-y: visible !important;
            }

            .inner_window_question {
                min-height: 305px;
                height: auto !important;
                display: flex;
                flex-direction: column;
            }

            .inner_window_question h3,
            .overlay_window h3 {
                background: #f3e6e6;
                border-color: #8e2929;
                color: #1a1111;
                padding: .2em .5em;
            }

            #campaign_sign {
                background-color: #8e2929;
                border-color: #d9a441;
                color: #ffffff;
            }

            #map_container {
                background-color: #fafff0;
                height: 30.78em;
            }

            #menu_container,
            #overall_result_container,
            #overall_result {
                background-color: #fafff0;
                color: #1a1111;
            }

            #menu_container h3 {
                background-color: #e7cccc;
                color: #1a1111;
            }

            #results_container .person_image {
                width: 230px;
                object-fit: cover;
            }

            .overlay_window {
                height: auto;
            }

            .person_image img,
            #election_image img {
                object-fit: cover;
                object-position: top;
            }

            #game_window g {
                display: flex;
                flex-flow: row wrap;
                justify-content: center;
                align-items: center;
                gap: 6px;
                padding: 5px 0;
            }

            #candidate_pic,
            img#candidate_pic {
                order: 1;
                width: 13em;
                height: 14em;
                object-fit: cover;
                object-position: top;
                flex-shrink: 0;
                margin: 0;
            }

            #running_mate_pic,
            img#running_mate_pic {
                order: 3;
                width: 13em;
                height: 14em;
                object-fit: cover;
                object-position: top;
                flex-shrink: 0;
                margin: 0;
            }

            .inner_window_sign_display {
                order: 2;
                flex: 1;
                min-width: 180px;
                max-width: 290px;
                min-height: 160px;
                display: flex;
                flex-direction: column;
                align-items: center;
                margin: .5em;
            }

            .person_description_window {
                display: flex;
                height: 320px;
            }

            .person_summary ul {
                padding: 0;
            }

            #map_footer {
                margin: 2.5em;
            }

            #election_description_window {
                height: 210px;
            }

            #inner_window_2 {
                height: 465px;
            }

            #inner_window_3,
            #inner_window_4 {
                height: 475px;
            }

            #game_window:has(#overall_results_button) table th {
                background: #8e2929 !important;
                color: #ffffff !important;
            }

            #game_window:has(#overall_results_button) table td {
                background: #fafff0 !important;
                color: #1a1111 !important;
            }
			
			 /* lock buttons to bottom */
			.inner_window_question p:has(#answer_select_button),
			.inner_window_question p:has(#view_electoral_map),
			.inner_window_question div:has(> #answer_select_button),
			.inner_window_question div:has(> #view_electoral_map) {
				position: absolute !important;
				bottom: 14px !important;
				left: 0 !important;
				right: 0 !important;
				margin: 0 !important;
				text-align: center !important;
			}
        `;
        document.head.appendChild(style);
    }
}

const theme = nct_stuff.themes[nct_stuff.selectedTheme];

theme.coloring_title     = "#c60101";
theme.coloring_window    = "#873333";
theme.coloring_container = "#4f3131";
theme.header_image       = chosenBanner;
theme.body_background    = "https://d.ibtimes.co.uk/en/full/1355835/north-korea-crowd.jpg?w=400";

applyTheme(theme);

corrr = `<h2>The Campaign Trail</h2>`;

//#endcode