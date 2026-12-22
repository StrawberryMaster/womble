/*
 * Mod Title: 1988 Iran-Contra
 * Mod Author: jackreacher2975
 * Mod Version: 1.0
 * Mod Description: An alternate history scenario where Reagan is forced to resign because of the Iran-Contra scandal.
 *
 * Coding License: Apache License 2.0
 * Writing License: Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)
 *
 * For the coding in this mod, I hereby release the code under the terms and conditions of the Apache License 2.0. The full text of the license can be found at:
 * https://choosealicense.com/licenses/apache-2.0/
 *
 * For the writing in this mod, including documentation, text files, and other non-software written works, I hereby release the content under the terms and conditions of the Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0) license. The full text of the license can be found at:
 * https://creativecommons.org/licenses/by-nc/4.0/legalcode
 *
 * By using, distributing, or modifying this mod, you agree to abide by the terms and conditions of both the Apache License 2.0 and the Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0) license.
 */

campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 15,
        "fields": {
            "year": 1988,
            "summary": "<div style='overflow:auto;height:200px;'><p>In 1987, the world experienced a shock, following President Reagan's resignation over the Iran-Contra scandal. His vice president, George Bush, also resigned following his own implication in the scandal. According to the presidential line of succession, Speaker of the House Jim Wright of Texas has taken the oath of office and has become the 42nd President. He has formed a unity Cabinet comprised of both Republicans and Democrats, and pledges to lead America through this time of crisis. Despite the chaos, the 1988 Presidential Election is still scheduled to take place. The Democrats ultimately chose to renominate President Wright, despite some tensions within the party. President Wright must now find a way to keep his party united while attracting moderates if he hopes to remain in office for another four years.</p><ul><li>The Republicans are demoralised after Iran-Contra, and need to nominate someone with no close connection to the Reagan administration to distance themselves from the whole affair. They eventually nominate James R. Thompson, the moderate Governor of Illinois.</li><li>The race is set as Wright vs Thompson. Wright is leading in the polls as the election approaches; campaign issues include Iran-Contra, escalating Cold War tensions, and the economic legacy of Reaganomics.</li></ul></div>",
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/2/27/President_Ronald_Reagan_meets_with_aides_on_Iran-Contra_%28cropped%29.jpg",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://media.gettyimages.com/id/50556148/pt/foto/reporters-clustering-around-house-spkr-james-c-wright-jr-with-reps-william-h-gray-iii-and-thomas.jpg?s=612x612&w=0&k=20&c=WM5krGqSCWOJXvABx2Kd5vnuTzjZvsphyuu4GBDF6rU=",
            "recommended_reading": "",
            "recommended_reading_enabled": false,
            "has_visits": 1,
            "no_electoral_majority_image": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Capitol_at_Dusk.JPG",
            "display_year": "1988IranContra"
        }
    }
];

campaignTrail_temp.temp_election_list = [
    {
        "id": 15,
        "year": 1988,
        "is_premium": 0,
        "display_year": "1988IranContra"
    }
];

campaignTrail_temp.credits = "jackreacher2975<br>This mod was restored as part of the Womble Restoration Project.";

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

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 153,
        "fields": {
            "first_name": "Jim",
            "last_name": "Wright",
            "election": 15,
            "party": "Democrat",
            "state": "Texas",
            "priority": 1,
            "description": "<div style='overflow:auto;height:205px;margin-top:-1em'><p>Jim Wright was elected to serve as Speaker of the House of Representatives in 1987, after a lengthy career in the House representing Texas’ 12th congressional district. Before that, Wright served with distinction in the Pacific theater in World War Two as a military aviator, and enjoyed a brief business career working in marketing.</p><p>In the aftermath of Reagan and Bush’s shock resignations, the presidential succession has defaulted to Wright, and he has now moved into the White House. Wright must now fight to overcome the unique constitutional circumstances of his inauguration to prove to the American people that he has the qualities to make a strong President, and try and move America on from the Iran-Contra scandal. Fortunately, Wright benefits from a broadly united Democratic base, while the public are sceptical but nonetheless willing to give a Wright Presidency a fair hearing. On the other hand, Wright’s Republican opponents are deeply divided and demoralised after Iran-Contra, and have reached the cusp of splitting altogether into competing factions. If Wright can stay the course and successfully exploit the problems his Republican foes are experiencing, he may well be rewarded with another five years in the Oval Office.</p></div>",
            "color_hex": "#2b5b84",
            "secondary_color_hex": "#6b94b8",
            "is_active": 1,
            "image_url": "https://media.gettyimages.com/id/50423412/pt/foto/house-spkr-jim-wright-speaking-to-press-incl-abcs-sam-donaldson-outside-wh-after-mtg-w-pres.jpg?s=612x612&w=0&k=20&c=scaB-m5eYAoUUnKQU5mjgPsuyKxTtLEF0BReANW8vG0=",
            "electoral_victory_message": "<h3>The Wright Stuff!</h3><p>With Iran-Contra and a divided Republican base, you were always the favourite to win this contest. Still, that shouldn’t take away from the importance of your achievement here. Despite never having won a national election before, you have successfully persuaded the American people to give you a full term in office. Your mandate is especially impressive, considering the strange constitutional circumstances of your ascent from the House Speakership to the Presidency.</p><p>As for your second term, a number of paths are now open to you. You can negotiate with the Soviets and attempt to decisively wind down the Cold War for good, bring about more transparency in government, and generally lean the country in a more progressive direction. Alternatively, depending on your election strategy, you could adopt a slightly more conservative tone, while still eschewing Reagan’s political style. For the moment, though, it’s time to head back to Fort Worth and crack open a nice cold beer at your victory party with Betty and the family. Well done, Mr. President. Here’s to the next four years!</p>",
            "electoral_loss_message": "<h3>Wright Gone Wrong?</h3><p>At first, when the evening news networks started calling the election for Thompson, you thought there had to be some kind of freak polling mistake. But no, it turns out that you somehow managed to lose, despite perhaps the most favourable electoral circumstances for a Democrat since LBJ’s famous trouncing of Barry Goldwater way back in 1964.</p><p>Tomorrow’s historians will take their guesses as to why you did this badly. Maybe you mishandled the tax issue, or you didn’t manage the fallout from Iran-Contra effectively. Whatever the reason, one thing’s clear: you lost this election. Pundits kept calling this race a change election after Reagan’s scandals, but maybe, when it came down to it, the American people didn’t want to change that much at all.</p><p>And that, in the end, is what stings the most for you. In the context of Iran-Contra and Nicaragua and all the rest of it, you had one chance to convince the American people to turn away from the scandals of Reagan and Bush, and vote for something different. But you failed. Instead, they cast their ballots for the same party as 1980 and 1984. An election that might have destroyed the Republican Party for years to come has instead spelled doom for your career in politics. That’s the hardest loss to take.</p>",
            "no_electoral_majority_message": "<h3>No candidate secured an Electoral College majority.</h3><p>You tried your utmost, but in the end, you couldn’t win enough electoral votes to secure another term as President. On the advice of your campaign lawyers, you have refused to concede, and Thompson has done likewise, while both of you attempt to figure out some kind of backroom deal in Congress. As a former Speaker, you know the dynamics of Congress like the back of your hand, yet the Republican Party has somehow emerged with more members of Congress than your party. Thompson will likely become the 43rd President, when all is said and done, but with multiple legal battles over the election set to dominate the next few months at least, the eventual outcome of the 1988 election remains unclear. Hopefully some sort of legal resolution can be found, otherwise things are going to get awkward in Washington.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 152,
        "fields": {
            "first_name": "James R.",
            "last_name": "Thompson",
            "election": 15,
            "party": "Republican",
            "state": "Illinois",
            "priority": 1,
            "description": "<div style='overflow:auto;height:205px;margin-top:-1em'><p><b>Not yet playable.</b> James R. Thompson has served as Governor of Illinois since 1977, and is the most prominent Republican elected to office in this nationally important swing state. A former attorney and federal prosecutor who led a crackdown on corruption in Chicago in the 1970s, and even had a hand in the investigation of Vice-President Spiro Agnew on bribery allegations in 1973, Thompson has built up an impressive track record on law-and-order issues. He is also a highly experienced administrator, having served in executive office now for just over a decade as Governor. At first glance, “Big Jim”, as he is jocularly known in Illinois circles, appears to be a highly credible candidate for the Presidency.</p><p>However, Thompson is emphatically not a Reaganite, and has spoken out in favour of pro-choice views in the past. He has also raised taxes a couple of times in his state. However, with most nationally known Reaganites leaving the Republican Party in protest after Iran-Contra, a moderate figure like Thompson may prove to be the party’s best bet in this election. Thompson trails Wright in the polls as the race begins. Can “Big Jim” overcome the albatross around his neck that is Iran-Contra, and pull off a surprising victory this fall?</p></div>",
            "color_hex": "#b53838",
            "secondary_color_hex": "#d17a7a",
            "is_active": 1,
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/1/13/Governor_James_Thompson_3_%283x4%29.jpg",
            "electoral_victory_message": "<h3>Thompson Triumphs!</h3><p>Well, this result was a surprise to everyone, including you. Despite having to contend with both the Iran-Contra scandal and a divided party base, you have ultimately pulled through and won this election for the Republicans. Maybe your particular brand of moderate centrism wasn’t as unappealing as some pundits made it out to be. Or maybe you took a different path, and managed to mend fences with the Reaganite conservative wing of the party somehow? Perhaps the country just wasn’t ready to vote for a more liberal administration led by Wright. The Democrats still control both Houses of Congress, however, so it would probably be a good idea to moderate on policy matters for the time being. Here’s to you, President Thompson.</p>",
            "electoral_loss_message": "<h3>Wright Set for Second Term!</h3><p>In a result that nearly everyone saw coming, you have lost the 1988 presidential election. As you watch the last few states being called for Wright on TV, you reflect to yourself that, realistically, no Republican was likely to succeed in the hostile political climate generated by Iran-Contra, even without adding in your problems facing down a divided party base. Disappointed Reaganites will now be furious at what they view as a capture of ‘their’ party by Northern liberals, followed by a humiliating loss to a powerful Democratic incumbent. Perhaps a moderate, even slightly progressive figure like yourself will clinch the Republican nomination in 1992, but you know deep down that this is wishful thinking. The next GOP nominee is far more likely to be a retrograde conservative like Pat Robertson, riding a wave of pro-Reagan backlash against your failed candidacy. As for you, your national career is almost certainly over, but Illinois is waiting to welcome you back to the governor’s mansion.</p>",
            "no_electoral_majority_message": "<h3>No candidate secured an Electoral College majority!</h3>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 154,
        "fields": {
            "first_name": "Paul",
            "last_name": "Sarbanes",
            "election": 15,
            "party": "Democrat",
            "state": "Maryland",
            "priority": 1,
            "description": "<p>Paul Sarbanes is a Senator from Maryland who served as an Iran-Contra committee member. His presence could help lock down the Eastern Seaboard for Wright, while his hawkish views on defence policy could attract voters concerned about national security issues who supported Reagan in 1980 and 1984. Overall, Sarbanes would be a reliable, competent pick for Vice President.</p>",
            "color_hex": "#0000ff",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Paul_Sarbanes%2C_official_color_photo.jpg",
            "electoral_victory_message": "<h3>REAL PATRIOT DUMMY EXAMPLE SWEEPS</h3>",
            "electoral_loss_message": "<h3>Fake News?</h3>",
            "no_electoral_majority_message": "<h3>DUMMY EXAMPLE RETURNS TO HELL</h3>",
            "description_as_running_mate": "<p>Paul Sarbanes is a Senator from Maryland who served as an Iran-Contra committee member. His presence could help lock down the Eastern Seaboard for Wright, while his hawkish views on defence policy could attract voters concerned about national security issues who supported Reagan in 1980 and 1984. Overall, Sarbanes would be a reliable, competent pick for Vice President.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 155,
        "fields": {
            "first_name": "Bob",
            "last_name": "Dole",
            "election": 15,
            "party": "Republican",
            "state": "Kansas",
            "priority": 1,
            "description": "<p>Bob Dole’s loyalty to the Republican Party is formidable, and the highly respected Kansas Senator has remained a key ally of the GOP establishment even as other Republicans have fled the party in the wake of Iran-Contra. Giving Dole the vice-presidential slot on the ticket would be an obvious move for Thompson, and would help in the farm states, as well as drawing support from wavering conservatives who might otherwise be tempted to stay at home on polling day.</p>",
            "color_hex": "#ff000d",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://media.gettyimages.com/id/50363535/pt/foto/senator-robert-j-dole-returning-from-geneva-arms-talks.jpg?s=612x612&w=0&k=20&c=_w6FIGnK61Lwf8EHfAlbOyn5eWfmJAix4ogXVAhpkFE=",
            "electoral_victory_message": "<h3>REAL PATRIOT DUMMY EXAMPLE SWEEPS</h3>",
            "electoral_loss_message": "<h3>Fake News?</h3>",
            "no_electoral_majority_message": "<h3>DUMMY EXAMPLE RETURNS TO HELL</h3>",
            "description_as_running_mate": "<p>Bob Dole’s loyalty to the Republican Party is formidable, and the highly respected Kansas Senator has remained a key ally of the GOP establishment even as other Republicans have fled the party in the wake of Iran-Contra. Giving Dole the vice-presidential slot on the ticket would be an obvious move for Thompson, and would help in the farm states, as well as drawing support from wavering conservatives who might otherwise be tempted to stay at home on polling day.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    }
];

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 154,
        "fields": {
            "candidate": 153,
            "running_mate": 154
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 155,
        "fields": {
            "candidate": 152,
            "running_mate": 155
        }
    }
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 15,
        "candidates": [
            152,
            153
        ]
    }
];

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 15,
        "candidates": [
            152,
            153
        ]
    }
];

campaignTrail_temp.modBoxTheme = {
    "header_color": "#1b2a41",
    "header_text_color": "#ffffff",
    "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
    "description_background_color": "#f5f2e8",
    "description_text_color": "#141820",
    "main_color": "#2c3b52",
    "secondary_color": "#8f2d2d",
    "secondary_hover_color": "#732222",
    "scrollbar_color": "#c5a45b #1e293b",
    "scrollbar_width": "auto",
    "image_border": "4px solid #c5a45b",
    "ui_text_color": "#ffffff"
};

jet_data = {
    "headerColor": "#1b2a41",
    "headerTextColor": "#ffffff",
    "windowColor": "#2c3b52",
    "containerColor": "#111824",
    "innerWindowColor": "#1e293b",
    "innerWindowTextColor": "#ffffff",
    "descriptionWindowColor": "#f5f2e8",
    "descriptionWindowTextColor": "#141820",
    "startButtonColor": "#8f2d2d",
    "bannerImageUrl": "",
    "backgroundImageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f8/White_House_at_Night_%283596772928%29.jpg",
    "gameTitle": "1988 Iran-Contra",
    "customQuote": "\"A few months ago I told the American people I did not trade arms for hostages.\"",
    "quoteTextColor": "#e7d49c",
    "endingTextColor": "#141820"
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
        document.body.style.backgroundImage = `linear-gradient(rgba(12, 18, 28, 0.45), rgba(12, 18, 28, 0.58)), url("${theme.body_background}")`;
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
            #wittyquote { color: #e7d49c; }
            .game_header h2 { color: #ffffff; }
			
			#header {
				display: block;
				width: 100%;
				height: 300px;
				object-fit: cover;
				object-position: center 25%;
			}

            .inner_window_w_desc {
                background-color: #1e293b !important;
                color: #ffffff;
            }
            .inner_window_w_desc h3, #credits {
                color: #ffffff;
            }
            .inner_window_front,
            .person_description_window,
            .election_description_window,
            .description_window_small {
                background-color: #f5f2e8 !important;
                color: #141820;
            }
            .campaign_trail_start_emphasis {
                background-color: #8f2d2d !important;
                color: #ffffff !important;
            }

            #game_window {
                border-color: #c5a45b;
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
                background: #e8e3d3;
                border-color: #2c3b52;
                color: #141820;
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
                background-color: #1b2a41;
                border-color: #c5a45b;
                color: #ffffff;
            }

            #map_container {
                background-color: #f5f2e8;
                height: 30.78em;
            }

            #menu_container,
            #overall_result_container,
            #overall_result {
                background-color: #f5f2e8;
                color: #141820;
            }

            #menu_container h3 {
                background-color: #dcd6c4;
                color: #141820;
            }

            #results_container .person_image {
                width: 230px;
                object-fit: cover;
                object-position: center;
            }

            .overlay_window {
                height: auto;
            }

            .overlay_window img,
            .person_image img,
            #election_image img {
                object-fit: cover;
                object-position: center;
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
                object-position: center;
                flex-shrink: 0;
                margin: 0;
            }

            #running_mate_pic,
            img#running_mate_pic {
                order: 3;
                width: 13em;
                height: 14em;
                object-fit: cover;
                object-position: center;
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
                background: #1b2a41 !important;
                color: #ffffff !important;
            }

            #game_window:has(#overall_results_button) table td {
                background: #f5f2e8 !important;
                color: #141820 !important;
            }
        `;
        document.head.appendChild(style);
    }
}

corrr = "\n              <h2>The Campaign Trail</h2><font id=\"wittyquote\" size=\"4\"><em>\"A few months ago I told the American people I did not trade arms for hostages.\"</em></font>\n            ";

const theme = nct_stuff.themes[nct_stuff.selectedTheme];

theme.coloring_title     = "#1b2a41";
theme.coloring_window    = "#2c3b52";
theme.coloring_container = "#111824";
theme.header_image       = "https://media.gettyimages.com/id/1276504932/pt/foto/view-of-us-president-ronald-reagan-as-he-meets-with-bipartisan-congressional-leaders-in-the.jpg?s=612x612&w=0&k=20&c=7okK8FdBDEg7k1OMwAzetmTOaqs8Y70dUqk-kMWe6zE=";
theme.body_background    = "https://upload.wikimedia.org/wikipedia/commons/f/f8/White_House_at_Night_%283596772928%29.jpg";

applyTheme(theme);

// This is a modified version of the music player
// used in the mod Duke.
class Song {
  constructor(title, artist, album, coverLink, audioOrYouTube) {
    if (arguments.length <= 4) {
      audioOrYouTube = coverLink;
      coverLink = album;
      album = undefined;
    }

    this.title = title;
    this.artist = artist;
    this.album = album;
    this.coverLink = coverLink;

    // detect and parse YouTube IDs, otherwise treat as a standard audio link
    this.youtubeId = extractYouTubeId(audioOrYouTube);
    this.audioLink = this.youtubeId ? null : (audioOrYouTube || null);
  }
  getTitle() { return this.title; }
  getArtist() { return this.artist; }
  getAlbum() { return this.album; }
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
let audioInstance = null;
let currentVolume = 1;

const ASSETS = {
  bg: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Solid_white.png",
  infoBg: "https://raw.githubusercontent.com/FlongydOlson/OlsonMods/refs/heads/main/Y./transparent.png",
  btnPrev: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='black'%3E%3Cpolygon points='13,4.5 4.5,12 13,19.5' stroke='black' stroke-width='2' stroke-linejoin='round'/%3E%3Crect x='16.5' y='4' width='3' height='16' rx='1.5'/%3E%3C/svg%3E",
  btnPlay: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='black'%3E%3Cpolygon points='6,4.5 18,12 6,19.5' stroke='black' stroke-width='2' stroke-linejoin='round'/%3E%3C/svg%3E",
  btnPause: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='black'%3E%3Crect x='6' y='4' width='3.5' height='16' rx='1.5'/%3E%3Crect x='14.5' y='4' width='3.5' height='16' rx='1.5'/%3E%3C/svg%3E",
  btnNext: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='black'%3E%3Crect x='4.5' y='4' width='3' height='16' rx='1.5'/%3E%3Cpolygon points='11,4.5 19.5,12 11,19.5' stroke='black' stroke-width='2' stroke-linejoin='round'/%3E%3C/svg%3E",
  volIcon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='miter'%3E%3Cpath d='M2 8h4l5-5v18l-5-5H2z' fill='white'/%3E%3Cline x1='6' y1='8' x2='6' y2='16'/%3E%3Cpath d='M14 7c2.5 2.5 2.5 7.5 0 10'/%3E%3Cpath d='M18 5c3.5 3.5 3.5 10.5 0 14'/%3E%3C/svg%3E"
};

// YouTube URL support
let ytApiReady = false;
let ytPlayer = null;
let ytPlayerReady = false;
let ytConstructing = false;
let ytProgressTimer = null;
let backendVolume = 1;

const ytHooks = {
  onEnded: null,
  onProgress: null
};

const ytCallbacks = [];

function flushYTCallbacks() {
  if (!ytPlayer || typeof ytPlayer.loadVideoById !== "function") return;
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

(function injectYouTubeAPI() {
  if (document.getElementById("yt-iframe-api")) return;
  const tag = document.createElement("script");
  tag.id = "yt-iframe-api";
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
})();

window.onYouTubeIframeAPIReady = function () {
  ytApiReady = true;
};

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
    let holder = document.getElementById("ytplayer");
    if (!holder) {
      const el = document.createElement("div");
      el.id = "ytplayer";
      el.style.width = "0px";
      el.style.height = "0px";
      el.style.position = "absolute";
      el.style.overflow = "hidden";
      el.style.pointerEvents = "none";
      document.body.appendChild(el);
      return el;
    }

    ytConstructing = true;
    try {
      ytPlayer = new YT.Player("ytplayer", {
        height: "0",
        width: "0",
        videoId: "",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          playsinline: 1
        },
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
              ytHooks.onEnded?.();
            }
            if (e.data === YT.PlayerState.PLAYING) {
              applyVolumeToYT();
            }
          }
        }
      });
    } catch (e) {
      ytConstructing = false;
      console.log("Could not create the YouTube player.", e);
      return;
    }

  };

  if (ytApiReady && window.YT && window.YT.Player) {
    createPlayer();
  } else {
    const timer = setInterval(() => {
      if (ytApiReady && window.YT && window.YT.Player) {
        clearInterval(timer);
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
    if (ytPlayer) {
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
    ytPlayer?.pauseVideo?.();
  } else {
    audio.pause();
  }
}

function backendSetVolume(audio, volume) {
  backendVolume = volume;
  audio.volume = volume;
  if (isYouTubeSong(ytCurrentSong())) applyVolumeToYT();
}

function backendGetCurrentTime() {
  const song = ytCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) return ytPlayer.getCurrentTime?.() || 0;
  const audio = ytAudioElement();
  return audio ? audio.currentTime || 0 : 0;
}

function backendGetDuration() {
  const song = ytCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) return ytPlayer.getDuration?.() || 0;
  const audio = ytAudioElement();
  return audio ? audio.duration || 0 : 0;
}

function backendSeekTo(seconds) {
  const song = ytCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) {
    ytPlayer.seekTo(seconds, true);
  } else {
    const audio = ytAudioElement();
    if (audio && Number.isFinite(audio.duration)) audio.currentTime = seconds;
  }
}

function changePlaylist(newPlaylist) {
  activePlaylist = newPlaylist;
  activePlaylist.currentSongIndex = 0;

  updateUI(activePlaylist);

  const audio = getAudioElement();
  const song = activePlaylist.getCurrentSong();

  if (song) {
    backendSetSrcAndLoad(song, audio);
    startYTProgressPump();
    backendPlay(audio)
      .then(() => updatePlayPauseIcon(true))
      .catch(e => console.log("Autoplay action deferred or blocked until user interaction", e));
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

  if (cover) cover.src = currentSong.getCoverLink();
  if (title) title.textContent = currentSong.getTitle();
  if (artist) {
    artist.textContent = currentSong.getArtist() + " | " + currentSong.getAlbum();
  }
}
window.updateUI = updateUI;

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

function setupMusicPlayer() {
  const gameWindow = document.getElementById("game_window");
  if (!gameWindow) {
    console.warn("game_window element not found. Player will not be attached.");
    return;
  }

  if (document.getElementById("player")) return;

  if (activePlaylist.songs.length === 0) {
    const defaultSongs = [
      new Song(
        "The Democratic Circus",
        "Talking Heads",
        "Naked (1988)",
        "https://upload.wikimedia.org/wikipedia/en/9/92/Naked_%28Talking_Heads_album_-_cover_art%29.jpg",
        "https://www.youtube.com/watch?v=cGnKI512TVI"
      ),
      new Song(
        "Call It Democracy",
        "Bruce Cockburn",
        "World of Wonders (1986)",
        "https://upload.wikimedia.org/wikipedia/en/e/eb/World_of_wonders_album_cover.jpg",
        "https://www.youtube.com/watch?v=UST-iDwgV-M"
      ),
      new Song(
        "51st State",
        "New Model Army",
        "The Ghost of Cain (1986)",
        "https://upload.wikimedia.org/wikipedia/en/9/93/TheGhostofCain.jpg",
        "https://www.youtube.com/watch?v=Xpo2-nVc27I"
      ),
      new Song(
        "Exhuming McCarthy",
        "R.E.M.",
        "Document (1987)",
        "https://upload.wikimedia.org/wikipedia/en/6/6f/R.E.M._-_Document.jpg",
        "https://www.youtube.com/watch?v=gZDGkqXCkSA"
      ),
      new Song(
        "Right and Wrong",
        "Joe Jackson",
        "Big World (1986)",
        "https://upload.wikimedia.org/wikipedia/en/1/1a/Big_World_cover.jpg",
        "https://www.youtube.com/watch?v=sT6SyL6AUDQ"
      ),
      new Song(
        "Heartland",
        "The The",
        "Infected (1986)",
        "https://upload.wikimedia.org/wikipedia/en/f/f4/The_The_-_Infected_CD_album_cover.jpg",
        "https://www.youtube.com/watch?v=P9FAbBPu8-c"
      ),
      new Song(
        "Help Save the Youth of America",
        "Billy Bragg",
        "Talking with the Taxman About Poetry (1986)",
        "https://upload.wikimedia.org/wikipedia/en/b/b6/BillyBraggTalkingwiththeTaxmanAboutPoetry.jpg",
        "https://www.youtube.com/watch?v=oxvEUlAXfoc"
      ),
      new Song(
        "Soldier of Plenty",
        "Jackson Browne",
        "Lives in the Balance",
        "https://upload.wikimedia.org/wikipedia/en/e/e3/Jackson_Browne_-_Lives_in_the_Balance.jpg",
        "https://www.youtube.com/watch?v=eZYYj0DMbbE"
      )
    ];
    defaultSongs.forEach(song => activePlaylist.addSong(song));
  }

  const style = document.createElement("style");
  style.textContent = `
    #player {
      border: 3px solid #000000;
      display: flex;
      flex-direction: row;
      height: 60px;
      background-image: url("${ASSETS.bg}");
    }
    #display-box {
      display: flex;
      align-items: center;
      width: 50%;
    }
    #cover {
      width: 60px;
      height: 60px;
    }
    #info-container {
      display: flex;
      flex-direction: row;
      height: auto;
      width: 380px;
      background-image: url("${ASSETS.infoBg}");
      background-size: cover;
      color: #000000;
    }
    #song-info {
      width: 100%;
      padding: 5px;
    }
    #song-info h3 {
      font-family: Geneva, Verdana, sans-serif;
      font-weight: bold;
      margin: 0;
    }
    #song-info p {
      font-family: Geneva, Verdana, sans-serif;
      font-size: 12px;
      margin: 1em 0 0;
    }
    #controls-container {
      display: flex;
      flex-direction: row;
      align-items: center;
      margin: 5px;
      width: 100%;
    }
    #controls {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-start;
      gap: 8px;
    }
    #controls img {
      width: 28px;
      height: 28px;
      cursor: pointer;
      object-fit: contain;
      user-select: none;
    }
    #progress-bar-container {
      width: 200%;
    }
    #progress-bar {
      -webkit-appearance: none;
      appearance: none;
      width: 80%;
      height: 12px;
      background: transparent;
      cursor: pointer;
      margin: 20px;
    }
    #progress-bar::-webkit-slider-runnable-track {
      height: 4px;
      background: #000;
      border-radius: 999px;
    }
    #progress-bar::-moz-range-track {
      height: 4px;
      background: #000;
      border-radius: 999px;
    }
    #progress-bar::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 12px;
      height: 12px;
      background: #fff;
      border: 2px solid #000;
      border-radius: 50%;
      margin-top: -4px;
    }
    #progress-bar::-moz-range-thumb {
      width: 12px;
      height: 12px;
      background: #fff;
      border: 2px solid #000;
      border-radius: 1%;
    }
    #volume-container {
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      margin: 5px;
      margin-top: 10px;
      width: 50%;
    }
    #volume-slider {
      -webkit-appearance: none;
      appearance: none;
      width: 150px;
      height: 5px;
      margin-top: 18px;
      background-color: #E3E3E3;
      border: 0px solid buttonborder;
      border-radius: 3px;
      display: flex;
      padding: 0;
      box-sizing: border-box;
      cursor: pointer;
    }
    #volume-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 13px;
      height: 13px;
      background: buttonface;
      background-color: #ffffff;
      border: 2px solid #000000;
      border-radius: 25%;
      cursor: pointer;
      box-sizing: border-box;
      margin-top: -2px;
    }
    #volume-slider::-moz-range-thumb {
      width: 13px;
      height: 13px;
      background: buttonface;
      background-color: #ffffff;
      border: 2px solid #000000;
      border-radius: 25%;
      cursor: pointer;
      box-sizing: border-box;
    }
    #menu_container {
      background-color: transparent;
    }
    .footer {
      border-color: #ffffff;
    }
  `;
  document.head.appendChild(style);

  const playerContainer = document.createElement("div");
  playerContainer.id = "player";
  playerContainer.innerHTML = `
    <div id="display-box">
      <img id="cover" src="">
      <div id="info-container">
        <div id="song-info">
          <h3 id="title"></h3>
          <p id="artist"></p>
        </div>
      </div>
    </div>
    <div id="controls-container">
      <div id="controls">
        <img id="prevButton" src="${ASSETS.btnPrev}" alt="Previous">
        <img id="playPauseButton" src="${ASSETS.btnPause}" alt="Play/Pause">
        <img id="nextButton" src="${ASSETS.btnNext}" alt="Next">
      </div>
      <div id="progress-bar-container">
        <input type="range" id="progress-bar" value="0" max="100" step="0.1">
      </div>
    </div>
    <div id="volume-container">
      <img src="${ASSETS.volIcon}" alt="Volume" style="width: 10%; margin-top: 12px;">
      <div class="is-horizontal" style="margin-left: 1%; height: 126px;">
        <input id="volume-slider" type="range" min="0" max="9" step="1" value="1">
      </div>
      <span id="volume-display" style="font-weight: bold; display: none;">1</span>
    </div>
  `;

  gameWindow.insertAdjacentElement("afterend", playerContainer);

  const audio = getAudioElement();
  const startSong = activePlaylist.getCurrentSong();
  if (startSong) backendSetSrcAndLoad(startSong, audio);
  startYTProgressPump();
  backendSetVolume(audio, currentVolume / 9);

  const playPauseBtn = document.getElementById("playPauseButton");
  const prevBtn = document.getElementById("prevButton");
  const nextBtn = document.getElementById("nextButton");
  const progressBar = document.getElementById("progress-bar");
  const volumeSlider = document.getElementById("volume-slider");
  const volDisplay = document.getElementById("volume-display");

  playPauseBtn.addEventListener("click", () => {
    if (isYouTubeSong(activePlaylist.getCurrentSong())) {
      const isPlaying = window.YT?.PlayerState
        ? ytPlayer?.getPlayerState?.() === YT.PlayerState.PLAYING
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
      backendPlay(audio)
        .then(() => updatePlayPauseIcon(true))
        .catch(err => console.log("Playback interaction error", err));
    } else {
      backendPause(audio);
      updatePlayPauseIcon(false);
    }
  });

  const playActiveTrack = () => {
    updateUI(activePlaylist);
    const song = activePlaylist.getCurrentSong();
    if (song) {
      backendSetSrcAndLoad(song, audio);
      startYTProgressPump();
      backendPlay(audio)
        .then(() => updatePlayPauseIcon(true))
        .catch(err => console.log("Playback action deferred", err));
    }
  };

  const advanceToNextSong = () => {
    activePlaylist.playNext();
    playActiveTrack();
  };

  ytHooks.onEnded = advanceToNextSong;

  ytHooks.onProgress = (current, duration) => {
    if (duration > 0) progressBar.value = (current / duration) * 100;
  };

  nextBtn.addEventListener("click", () => {
    activePlaylist.playNext();
    playActiveTrack();
  });

  prevBtn.addEventListener("click", () => {
    activePlaylist.playPrevious();
    playActiveTrack();
  });

  audio.addEventListener("timeupdate", () => {
    const duration = backendGetDuration();
    if (Number.isFinite(duration)) {
      progressBar.value = (backendGetCurrentTime() / duration) * 100;
    }
  });

  audio.addEventListener("ended", advanceToNextSong);

  progressBar.addEventListener("input", () => {
    const duration = backendGetDuration();
    if (Number.isFinite(duration)) {
      backendSeekTo((progressBar.value / 100) * duration);
    }
  });

  volumeSlider.addEventListener("input", (e) => {
    currentVolume = parseInt(e.target.value, 10);
    volDisplay.textContent = currentVolume;
    backendSetVolume(audio, currentVolume / 9);
  });

  updateUI(activePlaylist);
  backendPlay(audio)
    .then(() => updatePlayPauseIcon(true))
    .catch(() => updatePlayPauseIcon(false));
}

setupMusicPlayer();