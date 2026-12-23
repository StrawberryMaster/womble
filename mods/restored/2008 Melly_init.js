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
];

campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 20,
        "fields": {
            "year": 2016,
            "display_year": "2008 Melly",
            "summary": "<p>President John Bennett, whose popularity ratings have spiked upward following his shooting of Osama bin Laden, doesn’t have plenty of time left in the Oval Office. His Vice President, Melanie Young, vows to continue the legacy Bennett left while promising an even brighter future for America.</p><p>Running against her is Senator Erica Zimmerman from Connecticut, who was previously the running mate of former Secretary of State Annabelle Carter during the 2000 election. Will Melanie Young continue the streak of the GOP, or does Zimmerman avenge the Democratic loss of 2000?</p>",
            "image_url": "https://preview.redd.it/1k86m6gbp22f1.jpeg?width=320&crop=smart&auto=webp&s=b006a058313a64b18b817adcb626e3253a2c4816",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://preview.redd.it/ug8dkv17t22f1.jpeg?width=320&crop=smart&auto=webp&s=b731620de96fe51f380ef867d2c9253468e7f401",
            "recommended_reading": "",
            "recommended_reading_enabled": false,
            "has_visits": 1,
            "no_electoral_majority_image": "https://www.jetsimon.com/public/static/images/2012-no-majority.jpg"
        }
    }
];

campaignTrail_temp.temp_election_list = [
    {
        "id": 20,
        "year": 2016,
        "is_premium": 0,
        "display_year": "2008 Melly"
    }
];

campaignTrail_temp.credits = "Newinduvidual2700<br>This mod was restored by the Womble Restoration Project.";

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 12240,
        "fields": {
            "first_name": "Melanie",
            "last_name": "Young",
            "election": 20,
            "party": "Republican",
            "state": "Wyoming",
            "priority": 1,
            "description": "<p>As Vice President under the unbelievably popular John Bennett, Melanie Young enters 2008 hoping to carry his conservative coalition (and his record against terrorism) into a third consecutive Republican term. A proud Wyomingite who accompanied Bennett into Pakistan during the operation that killed Osama bin Laden, Young survived both a grenade blast that cost her a leg and the Bagram Air Base bombing, campaigning on crutches as a veteran of the fight she promises to finish.</p><p>Still, Young is no carbon copy of the outgoing president. Although rooted in the Bennett White House’s tax-cutting, Christian conservative mold, she carries a few liberal and independent streaks that don’t always sit neatly with her fellow party members. Now stepping out of Bennett’s shadow, she will have to convince voters she is more than just a third term in all but name.</p>",
            "color_hex": "#a30039",
            "secondary_color_hex": null,
            "is_active": 1,
            "image_url": "https://preview.redd.it/heb4f789x41f1.png?width=320&crop=smart&auto=webp&s=acc76937aba40dbc2a1e499cb182584d59d986c1",
            "electoral_victory_message": "<h3>You’ve won the 2008 election! Congratulations!</h3><p>You have secured yourself a spot in the Oval Office next year. With this, you get to continue the War on Terror, spread conservative values, and enact all your campaign’s promises. Some people consider you a third term of John Bennett, but don’t let these comments bring you down—there’s a lot of opportunity waiting for you in the White House. May God bless you, Ms. President!</p>",
            "electoral_loss_message": "<h3>You’ve lost the 2008 election…</h3><p>Erica Zimmerman manages to defeat you, avenging the close loss the Democrats suffered at the hands of President John Bennett in 2000. With this, you only have little time until you have to leave the White House, and politics as a whole if you choose to do so. If you want to stay in government, you can run as governor, Senate, or Congress—the list goes on. You could also choose to run again in 2012, too.</p>",
            "no_electoral_majority_message": "<h3>How?!</h3><p>Both candidates of the 2008 election have fought hard, but all efforts go to pot. The election has been deadlocked: recounts have been demanded in the battleground states, Supreme Court buildings are crowded with protests, and many are claiming voter fraud. It’s 2000, but worse. You and Zimmerman decide to battle it out in the courts for approval.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 12357,
        "fields": {
            "first_name": "Dana",
            "last_name": "Anderson",
            "election": 20,
            "party": "Republican",
            "state": "Minnesota",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#a30039",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://preview.redd.it/dxgcfhgvhjokpol-p-v0-7igws25u541f1.png?width=320&crop=smart&auto=webp&s=e0e826b6e35b6030301039f2940a293bbd0000db",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Minnesota Governor Dana Anderson brings executive experience, strong approval ratings back home, and also a longtime personal friendship with Melanie Young. Closely tied to the Bennett administration and its Cabinet, she has built a reputation as a pragmatic leader capable of working across party lines in a competitive Midwestern state.</p><p>For Young, Anderson is a reliable partner who can help her reassure moderate voters, and shares an easy working rapport with the top of the ticket. She may not deliver the flashiest geographic boost on paper, though her popularity in Minnesota and cooperative image may give her a chance of performing well there this year.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 12297,
        "fields": {
            "first_name": "Erica",
            "last_name": "Zimmerman",
            "election": 20,
            "party": "Democrat",
            "state": "Connecticut",
            "priority": 1,
            "description": "<p><b>For context only</b>. Senator Erica Zimmerman of Connecticut is no stranger to national campaigns. Eight years after running alongside former Secretary of State Annabelle Carter in the Democrats’ narrow 2000 defeat to John Bennett, Zimmerman returns at the top of the ticket, this time determined to settle the score and finally break the GOP’s hold on the White House.</p>",
            "color_hex": "#007399",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "",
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
        "pk": 50001,
        "fields": {
            "first_name": "Chesca",
            "last_name": "Chęciński",
            "election": 20,
            "party": "Republican",
            "state": "Alabama",
            "priority": 1,
            "description": "",
            "color_hex": "#a30039",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://preview.redd.it/3re0658qni2f1.png?width=320&crop=smart&auto=webp&s=94239800478ca469ae08e9af9da731e06e0301da",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Hailing from Alabama, Republican Chesca Chęciński brings a more Southern profile to the ticket. She can help reinforce the GOP’s regional footing across the Deep South, and also appeal to voters who have formed the backbone of the Bennett coalition since 2000.</p><p>Choosing Chęciński would signal a campaign more focused on locking down traditional Republican territory rather than chasing unconventional reaches elsewhere on the map.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50002,
        "fields": {
            "first_name": "Madison",
            "last_name": "Dawson",
            "election": 20,
            "party": "Republican",
            "state": "Indiana",
            "priority": 1,
            "description": "",
            "color_hex": "#a30039",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://preview.redd.it/gv5hc4uqni2f1.png?width=320&crop=smart&auto=webp&s=0a7d2fec72166a8810fc58679bab73a89036111c",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>A U.S. Representative from Indiana and a close personal friend of Melanie Young, Madison Dawson brings quite some energy to the ticket. She is an enthusiastic, if rather crowd-pleasing, speaker who can inject excitement into a rally and give your campaign a more approachable voice across the Midwest.</p><p>Behind the scenes, her personal bond with Young would make for an easy partnership, though her occasional departures from party orthodoxy mean she could just as easily frustrate party conservatives, as charm undecided voters.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50003,
        "fields": {
            "first_name": "Scott",
            "last_name": "Samson",
            "election": 20,
            "party": "Turbo Team",
            "state": "Massachusetts",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#a30039",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Former Massachusetts Governor Scott Samson leaves behind a solid, if rather understated, record from his time in office, having declined to run for a second term to take a step back from politics.</p><p>On paper, Samson is a bold gamble aimed straight at the Northeast, in particular at Zimmerman’s home state of Connecticut. Whether he can energize the conservative base beyond New England remains an open question, though.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    }
];

campaignTrail_temp.running_mate_json = [
    { "model": "campaign_trail.running_mate", "pk": 136455, "fields": { "candidate": 12240, "running_mate": 12357 } }, // Anderson
    { "model": "campaign_trail.running_mate", "pk": 142220, "fields": { "candidate": 12240, "running_mate": 50001 } }, // Chęciński
    { "model": "campaign_trail.running_mate", "pk": 172959, "fields": { "candidate": 12240, "running_mate": 50002 } } // Dawson
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 20,
        "candidates": [
            12240,
            12297
        ]
    }
];

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 20,
        "candidates": [
            12240,
            12297
        ]
    }
];

campaignTrail_temp.modBoxTheme = {
    "header_color": "#7c136e",
    "header_text_color": "#ffffff",
    "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
    "description_background_color": "#fdf4fc",
    "description_text_color": "#1e0a1b",
    "main_color": "#e4b4e0",
    "secondary_color": "#7c136e",
    "secondary_hover_color": "#5e0d53",
    "scrollbar_color": "#7c136e #fdf4fc",
    "scrollbar_width": "auto",
    "image_border": "4px solid #7c136e",
    "ui_text_color": "#1e0a1b"
};

jet_data = {
    "headerColor": "#7c136e",
    "headerTextColor": "#ffffff",
    "windowColor": "#e4b4e0",
    "containerColor": "#fbbce7",
    "innerWindowColor": "#b257a6",
    "innerWindowTextColor": "#ffffff",
    "descriptionWindowColor": "#fdf4fc",
    "descriptionWindowTextColor": "#1e0a1b",
    "startButtonColor": "#7c136e",
    "bannerImageUrl": "https://preview.redd.it/hwftw3jqo42f1.jpeg?width=1080&crop=smart&auto=webp&s=646fef0073da580eff0c890547389dcd035b1b79",
    "backgroundImageUrl": "https://devforum-uploads.s3.dualstack.us-east-2.amazonaws.com/uploads/optimized/4X/e/5/6/e5699dbdc711b60544e245d9e8452fb6efb8790e_2_690x298.jpeg",
    "endingTextColor": "#1e0a1b",
    "customQuote": "\"Use the one you shanked your friend with!\" -John Bennett",
    "gameTitle": "Melly For Me!"
};

HistHexcolour = ["#a30039", "#007399"];
HistName = ["Melanie Young", "Erica Zimmerman"];
HistEV = [284, 254];
HistPV = ["52,780,186", "53,645,799"];
HistPVP = ["49.6%", "50.4%"];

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
        document.body.style.backgroundImage = `url("${theme.body_background}")`;
        document.body.style.backgroundPosition = "center";
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundAttachment = "fixed";
    }

    if (!document.getElementById("modStyles")) {
        const style = document.createElement("style");
        style.id = "modStyles";
        style.textContent = `
            #results_container { color: #1e0a1b; }
            #wittyquote { color: #ffffff; }
            .game_header h2 { color: #ffffff; }

            #header {
                display: block;
                width: 100%;
                height: auto;
                object-fit: cover;
                object-position: center;
            }

            .inner_window_w_desc {
                background-color: #b257a6 !important;
                color: #ffffff;
            }
            .inner_window_w_desc h3, #credits {
                color: #ffffff;
            }
            .inner_window_front,
            .person_description_window,
            .election_description_window,
            .description_window_small {
                background-color: #fdf4fc !important;
                color: #1e0a1b;
            }
            .campaign_trail_start_emphasis {
                background-color: #7c136e !important;
                color: #ffffff !important;
            }

            #game_window {
                border-color: #7c136e;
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
                position: relative !important;
                min-height: 305px;
                height: auto !important;
                padding-bottom: 62px !important;
                box-sizing: border-box !important;
                display: flex;
                flex-direction: column;
            }

            .inner_window_question h3,
            .overlay_window h3 {
                background: #f3d9f0;
                border-color: #7c136e;
                color: #1e0a1b;
                padding: .2em .5em;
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

            #campaign_sign {
                background-color: #a30039;
                border-color: #fdf4fc;
                color: #ffffff;
            }

            #map_container {
                background-color: #fdf4fc;
                height: 30.78em;
            }

            #menu_container,
            #overall_result_container,
            #overall_result {
                background-color: #fdf4fc;
                color: #1e0a1b;
            }

            #menu_container h3 {
                background-color: #e9c8e6;
                color: #1e0a1b;
            }

            #results_container .person_image {
                width: 230px;
                object-fit: cover;
                object-position: top;
            }

            .overlay_window {
                height: auto;
            }

            .overlay_window img,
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
                background: #7c136e !important;
                color: #ffffff !important;
            }

            #game_window:has(#overall_results_button) table td {
                background: #fdf4fc !important;
                color: #1e0a1b !important;
            }
        `;
        document.head.appendChild(style);
    }
}

corrr = '<h2>Melly For Me!</h2>';

const theme = nct_stuff.themes[nct_stuff.selectedTheme];

theme.coloring_title     = "#7c136e";
theme.coloring_window    = "#e4b4e0";
theme.coloring_container = "#fbbce7";
theme.header_image       = "https://preview.redd.it/hwftw3jqo42f1.jpeg?width=1080&crop=smart&auto=webp&s=646fef0073da580eff0c890547389dcd035b1b79";
theme.body_background    = "https://devforum-uploads.s3.dualstack.us-east-2.amazonaws.com/uploads/optimized/4X/e/5/6/e5699dbdc711b60544e245d9e8452fb6efb8790e_2_690x298.jpeg";

applyTheme(theme);
//#endcode

// Initialise custom music
// This is a modified version of the music player
// used in the mod 2012: Obamanation.
class Song {
  constructor(title, artist, genre, year, coverLink, audioOrYouTube) {
    if (arguments.length <= 4) {
      audioOrYouTube = year;
      coverLink = genre;
      year = undefined;
      genre = undefined;
    }

    this.title = title;
    this.artist = artist;
    this.genre = genre;
    this.year = year;
    this.coverLink = coverLink;

    // detect and parse YouTube IDs, otherwise treat as a standard audio link
    this.youtubeId = extractYouTubeId(audioOrYouTube);
    this.audioLink = this.youtubeId ? null : (audioOrYouTube || null);
  }
  getTitle() { return this.title; }
  getArtist() { return this.artist; }
  getGenre() { return this.genre; }
  getYear() { return this.year; }
  getCoverLink() { return this.coverLink; }
  getAudioLink() { return this.audioLink; }
  getYouTubeId() { return this.youtubeId; }
}

class Playlist {
  constructor() {
    this.songs = [];
    this.currentSongIndex = 0;
  }
  addSong(song) { this.songs.push(song); }
  getCurrentSong() { return this.songs[this.currentSongIndex]; }

  playNext() {
    if (this.songs.length === 0) return;
    this.currentSongIndex = (this.currentSongIndex + 1) % this.songs.length;
  }

  playPrevious() {
    if (this.songs.length === 0) return;
    this.currentSongIndex = (this.currentSongIndex - 1 + this.songs.length) % this.songs.length;
  }
}

window.Playlist = Playlist;
window.Song = Song;

let activePlaylist = new Playlist();
window.playlist = activePlaylist;
let audioInstance = null;
let currentVolume = 1;

// assets
const ASSETS = {
  btnPrev: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0%25' stop-color='%23c06fb6'/%3E%3Cstop offset='100%25' stop-color='%237c136e'/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx='18' cy='18' r='16' fill='url(%23g)' stroke='%234a0a41' stroke-width='1.8'/%3E%3Crect x='11' y='11.5' width='2.8' height='13' rx='1' fill='%23ffffff'/%3E%3Cpolygon points='24.5,11.5 14.5,18 24.5,24.5' fill='%23ffffff' stroke='%23ffffff' stroke-width='1' stroke-linejoin='round'/%3E%3C/svg%3E",
  btnPlay: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0%25' stop-color='%23c96ca5'/%3E%3Cstop offset='100%25' stop-color='%237c136e'/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx='20' cy='20' r='18' fill='url(%23g)' stroke='%234a0a41' stroke-width='1.8'/%3E%3Cpolygon points='16,12 28.5,20 16,28' fill='%23ffffff' stroke='%23ffffff' stroke-width='1.2' stroke-linejoin='round'/%3E%3C/svg%3E",
  btnPause: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0%25' stop-color='%23c96ca5'/%3E%3Cstop offset='100%25' stop-color='%237c136e'/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx='20' cy='20' r='18' fill='url(%23g)' stroke='%234a0a41' stroke-width='1.8'/%3E%3Crect x='14' y='12.5' width='4.2' height='15' rx='1.2' fill='%23ffffff'/%3E%3Crect x='21.8' y='12.5' width='4.2' height='15' rx='1.2' fill='%23ffffff'/%3E%3C/svg%3E",
  btnNext: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0%25' stop-color='%23c06fb6'/%3E%3Cstop offset='100%25' stop-color='%237c136e'/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx='18' cy='18' r='16' fill='url(%23g)' stroke='%234a0a41' stroke-width='1.8'/%3E%3Cpolygon points='11.5,11.5 21.5,18 11.5,24.5' fill='%23ffffff' stroke='%23ffffff' stroke-width='1' stroke-linejoin='round'/%3E%3Crect x='22.2' y='11.5' width='2.8' height='13' rx='1' fill='%23ffffff'/%3E%3C/svg%3E",
  volIcon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M3 8.5h3.8L12 4v16l-5.2-4.5H3a.8.8 0 0 1-.8-.8V9.3a.8.8 0 0 1 .8-.8z' fill='%23e9c8e6' stroke='%234a0a41' stroke-width='1.5' stroke-linejoin='round'/%3E%3Cpath d='M15.3 9c1.9 1.7 1.9 4.3 0 6' fill='none' stroke='%237c136e' stroke-width='1.7' stroke-linecap='round'/%3E%3Cpath d='M18.1 6.5c3.2 3 3.2 8 0 11' fill='none' stroke='%23b257a6' stroke-width='1.7' stroke-linecap='round'/%3E%3C/svg%3E"
};

// YouTube URL support
let ytApiReady = !!(window.YT && window.YT.Player);
let ytPlayer = null;
let ytPlayerReady = false;
let ytConstructing = false;
let ytApiPollTimer = null;
let ytProgressTimer = null;
let backendVolume = 1;

const ytHooks = {
  onEnded: null,
  onProgress: null
};

const ytCallbacks = [];

function flushYTCallbacks() {
  if (!ytPlayer || !ytPlayerReady || typeof ytPlayer.loadVideoById !== "function") return;
  while (ytCallbacks.length) {
    const cb = ytCallbacks.shift();
    try {
      cb?.();
    } catch (e) {
      console.log("YouTube player callback failed.", e);
    }
  }
}

function extractYouTubeId(url) {
  if (typeof url !== "string") return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/))([\w-]{11})/);
  return match ? match[1] : null;
}

function isYouTubeSong(song) {
  return !!song?.getYouTubeId?.();
}

const prevYTReady = typeof window.onYouTubeIframeAPIReady === "function"
  ? window.onYouTubeIframeAPIReady
  : null;

window.onYouTubeIframeAPIReady = function () {
  ytApiReady = true;
  if (prevYTReady) prevYTReady();
};

(function injectYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    ytApiReady = true;
    return;
  }
  if (document.getElementById("yt-iframe-api")) return;
  const tag = document.createElement("script");
  tag.id = "yt-iframe-api";
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
})();

function applyVolumeToYT() {
  if (!ytPlayer || typeof ytPlayer.setVolume !== "function") return;
  try {
    ytPlayer.setVolume(Math.round(backendVolume * 100));
    if (backendVolume === 0) ytPlayer.mute();
    else ytPlayer.unMute();
  } catch (e) {}
}

function ensureYTPlayer(onReady) {
  if (onReady) ytCallbacks.push(onReady);
  if (ytPlayer && ytPlayerReady && typeof ytPlayer.loadVideoById === "function") {
    flushYTCallbacks();
    return;
  }
  if (ytConstructing) return;

  const createPlayer = () => {
    // guard against duplicate construction
    if (ytConstructing || ytPlayerReady || (ytPlayer && typeof ytPlayer.loadVideoById === "function")) {
      flushYTCallbacks();
      return;
    }

    let holder = document.getElementById("ytplayer");
    if (!holder) {
      holder = document.createElement("div");
      holder.id = "ytplayer";
      Object.assign(holder.style, {
        width: "0px",
        height: "0px",
        position: "fixed",
        left: "-9999px",
        top: "-9999px",
        opacity: "0.01",
        overflow: "hidden",
        pointerEvents: "none"
      });
      document.body.appendChild(holder);
    }

    const playerVars = {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      rel: 0,
      playsinline: 1
    };
    if (window.location.origin && window.location.origin !== "null" && window.location.protocol.startsWith("http")) {
      playerVars.origin = window.location.origin;
    }

    ytConstructing = true;
    try {
      ytPlayer = new YT.Player(holder, {
        height: "200",
        width: "200",
        videoId: "",
        playerVars,
        events: {
          onReady: (event) => {
            ytConstructing = false;
            ytPlayer = event.target;
            ytPlayerReady = true;
            applyVolumeToYT();
            flushYTCallbacks();
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) {
              updatePlayPauseIcon(false);
              ytHooks.onEnded?.();
            } else if (e.data === YT.PlayerState.PLAYING) {
              applyVolumeToYT();
              updatePlayPauseIcon(true);
            } else if (e.data === YT.PlayerState.PAUSED) {
              updatePlayPauseIcon(false);
            }
          },
          onError: (e) => {
            const song = ytCurrentSong();
            console.warn(`YouTube playback error ${e.data} on "${song?.getTitle?.() || "unknown"}" (${song?.getYouTubeId?.() || ""})`);
            updatePlayPauseIcon(false);
          }
        }
      });
    } catch (e) {
      ytConstructing = false;
      console.log("Could not create the YouTube player.", e);
    }
  };

  if (window.YT && window.YT.Player) {
    ytApiReady = true;
    createPlayer();
  } else if (!ytApiPollTimer) {
    // single shared poll timer so callbacks don't spawn duplicate players
    ytApiPollTimer = setInterval(() => {
      if (window.YT && window.YT.Player) {
        clearInterval(ytApiPollTimer);
        ytApiPollTimer = null;
        ytApiReady = true;
        createPlayer();
      }
    }, 50);
  }
}

function stopYTProgressPump() {
  if (ytProgressTimer) {
    clearInterval(ytProgressTimer);
    ytProgressTimer = null;
  }
}

function startYTProgressPump() {
  stopYTProgressPump();
  ytProgressTimer = setInterval(() => {
    ytHooks.onProgress?.(backendGetCurrentTime(), backendGetDuration());
  }, 250);
}

function backendSetSrcAndLoad(song, audio) {
  if (!song) return;

  if (isYouTubeSong(song)) {
    stopYTProgressPump();
    ensureYTPlayer(() => {
      ytPlayer.loadVideoById(song.getYouTubeId());
      applyVolumeToYT();
    });
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  } else {
    stopYTProgressPump();
    if (ytPlayer && ytPlayerReady) {
      try { ytPlayer.stopVideo(); } catch (e) {}
    }
    audio.src = song.getAudioLink() || "";
    audio.load();
  }
}

function ytCurrentSong() { return activePlaylist.getCurrentSong(); }
function ytAudioElement() { return getAudioElement(); }

function backendPlay(audio) {
  const song = ytCurrentSong();
  if (!song) return Promise.resolve();

  if (isYouTubeSong(song)) {
    return new Promise((resolve) => {
      ensureYTPlayer(() => {
        ytPlayer.playVideo();
        resolve();
      });
    });
  }

  return audio.play().catch(e => {
    console.log("Playback deferred for user interaction.", e);
  });
}

function backendPause(audio) {
  const song = ytCurrentSong();
  if (!song) return;

  if (isYouTubeSong(song)) {
    if (ytPlayerReady) ytPlayer?.pauseVideo?.();
  } else {
    audio.pause();
  }
}

function backendSetVolume(audio, volume) {
  backendVolume = volume;
  audio.volume = volume;
  if (isYouTubeSong(ytCurrentSong()) && ytPlayerReady) applyVolumeToYT();
}

function backendGetCurrentTime() {
  const song = ytCurrentSong();
  if (isYouTubeSong(song) && ytPlayerReady && ytPlayer) return ytPlayer.getCurrentTime?.() || 0;
  const audio = ytAudioElement();
  return audio ? audio.currentTime || 0 : 0;
}

function backendGetDuration() {
  const song = ytCurrentSong();
  if (isYouTubeSong(song) && ytPlayerReady && ytPlayer) return ytPlayer.getDuration?.() || 0;
  const audio = ytAudioElement();
  return audio ? audio.duration || 0 : 0;
}

function backendSeekTo(seconds) {
  const song = ytCurrentSong();
  if (isYouTubeSong(song) && ytPlayerReady && ytPlayer) {
    ytPlayer.seekTo(seconds, true);
  } else {
    const audio = ytAudioElement();
    if (audio && Number.isFinite(audio.duration)) audio.currentTime = seconds;
  }
}

function changePlaylist(newPlaylist) {
  activePlaylist = newPlaylist;
  window.playlist = newPlaylist;
  activePlaylist.currentSongIndex = 0;

  updateUI(activePlaylist);

  const audio = getAudioElement();
  const song = activePlaylist.getCurrentSong();

  if (song) {
    backendSetSrcAndLoad(song, audio);
    startYTProgressPump();
    backendSetVolume(audio, currentVolume / 9);
    backendPlay(audio).catch(e => console.log("Autoplay blocked or waiting for interaction", e));
    updatePlayPauseIcon(true);
  }
}
window.changePlaylist = changePlaylist;

function updateUI(playlist) {
  const currentSong = playlist.getCurrentSong();
  const player = document.getElementById("player");

  if (!player || !currentSong) return;

  const cover = player.querySelector("#cover");
  const title = player.querySelector("#title");
  const artist = player.querySelector("#artist");
  const genre = player.querySelector("#genre");
  const year = player.querySelector("#year");

  if (cover) cover.src = currentSong.getCoverLink();
  if (title) title.textContent = currentSong.getTitle();
  if (artist) artist.textContent = currentSong.getArtist();
  if (genre) genre.textContent = currentSong.getGenre ? currentSong.getGenre() : "";
  if (year) year.textContent = currentSong.getYear ? currentSong.getYear() : "";
}
window.updateUI = updateUI;

// helpers
function getAudioElement() {
  if (!audioInstance) {
    audioInstance = document.createElement("audio");
    audioInstance.id = "audio";
    document.body.appendChild(audioInstance);
  }
  return audioInstance;
}

function updatePlayPauseIcon(isPlaying) {
  const btn = document.getElementById("playPauseButton");
  if (btn) {
    btn.src = isPlaying ? ASSETS.btnPause : ASSETS.btnPlay;
  }
}

// setup
function setupMusicPlayer() {
  const gameWindow = document.getElementById("game_window");
  if (!gameWindow) {
    console.warn("game_window element not found. Player will not be attached.");
    return;
  }

  // prevent duplicate players
  if (document.getElementById("player")) return;

  const fallbackCover = "https://preview.redd.it/1k86m6gbp22f1.jpeg?width=320&crop=smart&auto=webp&s=b006a058313a64b18b817adcb626e3253a2c4816";

  const defaultSongs = [
    [
      "Rollercoaster",
      "Janet Jackson",
      "R&B / Pop",
      "2008",
      "https://upload.wikimedia.org/wikipedia/en/3/34/Janet_Jackson_Discipline.png",
      "https://music.youtube.com/watch?v=Os-EeOSaJ5c"
    ],
    [
      "I Know UR Girlfriend Hates Me",
      "Annie",
      "Electropop",
      "2008",
      "https://upload.wikimedia.org/wikipedia/en/2/24/I_Know_UR_Girlfriend_Hates_Me_%28Annie_single_-_cover_art%29.jpg",
      "https://music.youtube.com/watch?v=ctAjtJ9OOOI"
    ],
    [
      "The One",
      "Kylie Minogue",
      "Electropop",
      "2007",
      "https://upload.wikimedia.org/wikipedia/en/d/d6/Kylie_Minogue_-_X.png",
      "https://music.youtube.com/watch?v=cGxn2jIKiR4"
    ],
    [
      "Movie Star",
      "Róisín Murphy",
      "Electro-Disco",
      "2007",
      "https://upload.wikimedia.org/wikipedia/en/c/c6/Roisin_Murphy_-_Overpowered.png",
      "https://music.youtube.com/watch?v=jrwjiO1MCVs"
    ],
    [
      "Ghosts",
      "Ladytron",
      "Electropop",
      "2008",
      "https://upload.wikimedia.org/wikipedia/en/c/c5/Ladytron_-_Velocifero.png",
      "https://music.youtube.com/watch?v=9yaEwcmrR4Q"
    ],
    [
      "One Pure Thought",
      "Hot Chip",
      "Indietronica",
      "2008",
      "https://upload.wikimedia.org/wikipedia/en/5/56/Hot_Chip_-_Made_in_the_Dark.jpg",
      "https://music.youtube.com/watch?v=wlhSztZcsqU"
    ],
    [
      "The Geeks Were Right",
      "The Faint",
      "Dance-Punk",
      "2008",
      "https://upload.wikimedia.org/wikipedia/en/6/69/TheFaint-Fasciinatiion.jpg",
      "https://music.youtube.com/watch?v=myCSNMZ-FEQ"
    ],
    [
      "XR2",
      "M.I.A.",
      "Alt Hip-Hop",
      "2007",
      "https://upload.wikimedia.org/wikipedia/en/c/cf/M.I.A._-_Kala.png",
      "https://music.youtube.com/watch?v=kcTvHtC3lMM"
    ],
    [
      "We Share Our Mothers' Health",
      "The Knife",
      "Synth-Pop",
      "2006",
      "https://upload.wikimedia.org/wikipedia/en/e/ef/The_Knife_-_Silent_Shout_%28album%29.png",
      "https://music.youtube.com/watch?v=ydOqKi1CNqg"
    ]
  ];

  if (activePlaylist.songs.length === 0) {
    defaultSongs.forEach(data => activePlaylist.addSong(new Song(...data)));
  }

  // inject CSS
  const style = document.createElement("style");
  style.textContent = `
    #player {
      border: 3px solid #7c136e;
      display: flex;
      flex-direction: row;
      height: 191px;
	  background:
		  linear-gradient(125deg, 
			rgba(255, 255, 255, 0.55) 0%, 
			rgba(255, 255, 255, 0.15) 38%, 
			rgba(255, 255, 255, 0) 38.5%
		  ),
		  repeating-linear-gradient(
			0deg,
			rgba(255, 255, 255, 0.12) 0px,
			rgba(255, 255, 255, 0.12) 1px,
			rgba(124, 19, 110, 0.06) 1px,
			rgba(124, 19, 110, 0.06) 2px
		  ),
		  radial-gradient(circle at 50% 90%, 
			#fdf4fc 0%, 
			#f5d3f1 45%, 
			#d28bca 90%, 
			#a84b9f 100%
		  );
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.85), 0 3px 10px rgba(74,10,65,0.25);
      font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
    }
    #display-box { display: flex; align-items: center; width: 50%; }
    #cover {
      width: 176px;
      height: 176px;
      margin: .2em;
      object-fit: cover;
      border: 2px solid #7c136e;
      border-radius: 3px;
      box-shadow: 0 2px 6px rgba(74,10,65,0.3);
    }
    #info-container {
      display: flex;
      flex-direction: row;
      height: 185px;
      width: 185px;
      margin-top: 3px;
      color: #1e0a1b;
    }
    #song-info { width: 100%; padding: 5px; box-sizing: border-box; }
    #title { font-weight: bold; margin: 5px 0; font-size: 15px; color: #4a0a41; }
    #artist, #genre, #year { margin: 3px 0; font-size: 12px; color: #1e0a1b; }
    #artist { font-weight: 600; }

    #controls-container {
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      margin: 10px; width: 100%; gap: 6px;
    }
    #controls {
      display: flex; flex-direction: row; align-items: center; justify-content: center;
      width: 80%; gap: 8px; cursor: pointer;
    }
    #controls img {
      width: 32px;
      height: 32px;
      transition: transform 0.1s, filter 0.15s;
      filter: drop-shadow(0 1px 2px rgba(74, 10, 65, 0.25));
    }
    #controls #playPauseButton {
      width: 40px;
      height: 40px;
    }
    #controls img:hover {
      filter: brightness(1.06) drop-shadow(0 1px 3px rgba(124, 19, 110, 0.4));
    }
    #controls img:active { transform: scale(0.95); }

    /* progress bar */
    #progress-bar-container {
      background: radial-gradient(circle at 0 50%, #4a0a4122 10px, transparent 30px),
                  radial-gradient(circle at 100% 50%, #4a0a4122 10px, transparent 30px),
                  linear-gradient(180deg, #f9e6f6cf, #fdf4fccf 3px, #e4c6e1cf 6px, #d3aed0cf 0, #dfc0dccf),
                  #e8cde5;
      border: 1px solid #7c136e;
      border-radius: 3px;
      box-shadow: inset 0 0 0 1px #ffffff88, 0 0 0 1px #fbbce766;
      height: 15px;
      margin-top: 18px;
      overflow: hidden;
      width: 80%;
      cursor: pointer;
    }

    #progress {
      background-color: #a30039;
      background-image: linear-gradient(180deg, #f9a8d4b0, #f5d0feb0 3px, #b257a6b0 6px, transparent 0),
                        radial-gradient(circle at 0 50%, #00000028 10px, transparent 30px),
                        radial-gradient(circle at 100% 50%, #00000028 10px, transparent 30px),
                        linear-gradient(180deg, transparent 65%, #ffffff66),
                        linear-gradient(180deg, transparent 6px, #7c136e44 0, #4a0a4144);
      box-shadow: inset 0 0 0 1px #ffffff33;
      height: 100%;
      width: 0%;
      overflow: hidden;
    }

    #volume-container { display: flex; flex-direction: column; align-items: center; justify-content: center; padding-right: 6px; }
    #volume-container img {
      width: 22px;
      height: 22px;
      margin-bottom: 4px;
    }
    #volume-display { font-weight: bold; display: none; }

    :root {
      --w7-sdt-w: 10px;
      --w7-sdt-h: 18px;
      --w7-surface: #f5d3f1;
      --w7-sdt-icon: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAASCAYAAABit09LAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAC7SURBVHgBlZLBCYQwEEVj9CDYgRfbswF7sRAbsArPdhBICDmEzPoDE9CdXeKH0eHP48fINOrSPM+k/mhd16YDtCyLmqZJhM7zxIs6PAF570WQAzJIRLkksd89DUl939eB1Ym3b0wpiQBmIYSXiTFGZYwRgWEY6o8uIPQLZGlu2rYtP54L3g3c912N45gHSEahh4dZERZj2zZyztFxHLnQw/vaLIattbmeULkMdg6XxLFaa3WB7MlCirTIHxVUkxicbwSEAAAAAElFTkSuQmCC");
      --w7-sdt-icon-h: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAASCAMAAABVab95AAAAWlBMVEUAAAAAjf8AVpo8f7G44/v5/f7l9P3g8/za8Pzp9v32+/7u+f695v2z4PmWvdjr9/1onMKu3vjQ4e2Zv9l+pcJLc5GTu9eMtNGCqseLrcVhlbt0l7BWfptOdpOMIi2BAAAAA3RSTlMADUenYG6gAAAAWklEQVQI113GRwKAIAwEwCBBRaUo9vL/b0qWG3MaaqKG2FBcDCw3aWPB6NwW6nYgHUoHaQ9VxwlGKUPVwC7joOlIgeeZQ3pJnd46Z/2miNTqbZl8918efj2yH/8dBY1fB+zGAAAAAElFTkSuQmCC");
      --w7-sdt-icon-a: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAASCAYAAABit09LAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACsSURBVHgB3ZKxCoMwEIYvJWOn0r10LHTuVDp1KIU+RN+gT9FZ6AP0LYqDY+nQWXAScXMQdRYh+ouRqEF0cPGHHJfcl7sbfkaFroYlqEefx5lxQK/blu6rjRZ6R34RLcFxAWSkmRZEbUkeLWigZgVymZhuoid264lGjwMvTkhmtYsqvKEGMQQY43jYNwoy//7t0j31b8DPXyBOcVYe5Kr9mDpKdoY6ndoCrDNyDnRZRNbxQWFyAAAAAElFTkSuQmCC");
    }

    input[type=range] {
      -webkit-appearance: none;
      -moz-appearance: none;
      appearance: none;
      background: transparent;
      padding: 10px 1px;
      width: 100%;
    }
    input[type=range]:focus-visible { outline: 1px dotted #4a0a41; }

    input[type=range]::-webkit-slider-thumb {
      -webkit-appearance: none;
      background: var(--w7-sdt-icon);
      filter: drop-shadow(1px 1px 0 rgba(74, 10, 65, 0.2));
      height: var(--w7-sdt-h);
      transform: translateY(-7px);
      width: var(--w7-sdt-w);
    }
    input[type=range]::-webkit-slider-thumb:hover {
      background: var(--w7-sdt-icon-h);
      filter: hue-rotate(100deg) saturate(1.15) drop-shadow(1px 1px 0 rgba(74, 10, 65, 0.25));
    }
    input[type=range]::-webkit-slider-thumb:active {
      background: var(--w7-sdt-icon-a);
      filter: hue-rotate(100deg) saturate(1.25) drop-shadow(1px 1px 0 rgba(74, 10, 65, 0.25));
    }

    input[type=range]::-moz-range-thumb {
      background: var(--w7-sdt-icon);
      border: 0;
      border-radius: 0;
      filter: drop-shadow(1px 1px 0 rgba(74, 10, 65, 0.2));
      height: var(--w7-sdt-h);
      width: var(--w7-sdt-w);
    }
    input[type=range]::-moz-range-thumb:hover {
      background: var(--w7-sdt-icon-h);
      filter: hue-rotate(100deg) saturate(1.15) drop-shadow(1px 1px 0 rgba(74, 10, 65, 0.25));
    }
    input[type=range]::-moz-range-thumb:active {
      background: var(--w7-sdt-icon-a);
      filter: hue-rotate(100deg) saturate(1.25) drop-shadow(1px 1px 0 rgba(74, 10, 65, 0.25));
    }

    input[type=range]::-webkit-slider-runnable-track {
      background: var(--w7-surface);
      box-shadow: inset 1px 1px 1px #7c136e88, inset -1px 0 #7c136e88, 0 1px #fff;
      box-sizing: border-box;
      height: 3px;
      width: 100%;
    }
    input[type=range]::-moz-range-track {
      background: var(--w7-surface);
      box-shadow: inset 1px 1px 1px #7c136e88, inset -1px 0 #7c136e88, 0 1px #fff;
      box-sizing: border-box;
      height: 3px;
      width: 100%;
    }

    .is-vertical {
      display: inline-block;
      height: 126px;
      margin: 0 1em 1em 0;
      transform: translateY(50%);
      width: 4px;
    }
    .is-vertical > input[type=range] {
      height: 4px;
      margin: 0 16px 0 6px;
      transform: rotate(270deg) translateX(calc(-50% + 8px));
      transform-origin: left;
      width: 125px;
    }
    .is-vertical > input[type=range]::-webkit-slider-thumb {
      transform: translateY(-8px) scaleX(-1);
    }
    .is-vertical > input[type=range]::-moz-range-thumb {
      transform: translateY(2px) scaleX(-1);
    }
  `;
  document.head.appendChild(style);

  // create HTML
  const playerContainer = document.createElement("div");
  playerContainer.id = "player";
  playerContainer.innerHTML = `
    <div id="display-box">
      <img id="cover" src="">
      <div id="info-container">
        <div id="song-info">
          <h3 id="title"></h3>
          <p id="artist"></p>
          <p id="genre"></p>
          <p id="year"></p>
        </div>
      </div>
    </div>
    <div id="controls-container">
      <div id="controls">
        <img id="prevButton" src="${ASSETS.btnPrev}" alt="Previous">
        <img id="playPauseButton" src="${ASSETS.btnPlay}" alt="Play/Pause">
        <img id="nextButton" src="${ASSETS.btnNext}" alt="Next">
      </div>
      <div id="progress-bar-container">
        <div id="progress"></div>
      </div>
    </div>
    <div id="volume-container">
      <img src="${ASSETS.volIcon}" alt="Volume">
      <div class="is-vertical">
        <input type="range" id="volumeSlider" min="0" max="9" step="1" value="1">
      </div>
      <span id="volume-display">1</span>
    </div>
  `;

  gameWindow.insertAdjacentElement("afterend", playerContainer);

  // set up audio & logic
  const audio = getAudioElement();
  const startSong = activePlaylist.getCurrentSong();
  if (startSong) backendSetSrcAndLoad(startSong, audio);
  backendSetVolume(audio, currentVolume / 9);

  const playPauseBtn = document.getElementById("playPauseButton");
  const prevBtn = document.getElementById("prevButton");
  const nextBtn = document.getElementById("nextButton");
  const progressBarContainer = document.getElementById("progress-bar-container");
  const progressBar = document.getElementById("progress");
  const volumeSlider = document.getElementById("volumeSlider");
  const volDisplay = document.getElementById("volume-display");

  volumeSlider.value = currentVolume;

  // play/pause
  playPauseBtn.addEventListener("click", () => {
    if (isYouTubeSong(activePlaylist.getCurrentSong())) {
      const playerState = ytPlayerReady && ytPlayer?.getPlayerState
        ? ytPlayer.getPlayerState()
        : -1;
      const isPlaying = window.YT?.PlayerState
        ? (playerState === YT.PlayerState.PLAYING || playerState === YT.PlayerState.BUFFERING)
        : false;
      if (isPlaying) {
        backendPause(audio);
        updatePlayPauseIcon(false);
      } else {
        startYTProgressPump();
        backendPlay(audio);
        updatePlayPauseIcon(true);
      }
      return;
    }

    if (audio.paused) {
      audio.play();
      updatePlayPauseIcon(true);
    } else {
      audio.pause();
      updatePlayPauseIcon(false);
    }
  });

  // next/prev
  const playSongAtIndex = () => {
    updateUI(activePlaylist);
    const song = activePlaylist.getCurrentSong();
    if (!song) return;
    backendSetSrcAndLoad(song, audio);
    startYTProgressPump();
    backendSetVolume(audio, currentVolume / 9);
    backendPlay(audio);
    updatePlayPauseIcon(true);
  };

  const handleTrackEnded = () => {
    activePlaylist.playNext();
    playSongAtIndex();
  };

  ytHooks.onEnded = () => {
    handleTrackEnded();
  };

  ytHooks.onProgress = (current, duration) => {
    if (duration > 0) progressBar.style.width = (current / duration) * 100 + "%";
  };

  nextBtn.addEventListener("click", () => {
    activePlaylist.playNext();
    playSongAtIndex();
  });

  prevBtn.addEventListener("click", () => {
    activePlaylist.playPrevious();
    playSongAtIndex();
  });

  // progress bar
  audio.addEventListener("timeupdate", () => {
    const duration = backendGetDuration();
    if (Number.isFinite(duration)) {
      progressBar.style.width = (backendGetCurrentTime() / duration) * 100 + "%";
    }
  });

  audio.addEventListener("ended", () => {
    handleTrackEnded();
  });

  // click to scrub progress
  progressBarContainer.addEventListener("click", (e) => {
    const duration = backendGetDuration();
    if (Number.isFinite(duration)) {
      const rect = progressBarContainer.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      if (width > 0) {
        backendSeekTo((clickX / width) * duration);
      }
    }
  });

  // volume
  volumeSlider.addEventListener("input", (e) => {
    currentVolume = parseInt(e.target.value, 10);
    volDisplay.textContent = currentVolume;
    backendSetVolume(audio, currentVolume / 9);
  });

  // initial play
  updateUI(activePlaylist);
  startYTProgressPump();
  backendPlay(audio)
    .then(() => updatePlayPauseIcon(true))
    .catch(() => updatePlayPauseIcon(false));
}

const gameWindow_player = document.getElementById("game_window");
setupMusicPlayer();