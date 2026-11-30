e = campaignTrail_temp;
RecReading = true;

// styling configuration for the mod box
campaignTrail_temp.modBoxTheme = {
    "header_color": "#700016",
    "header_text_color": "#ffffff",
    "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
    "description_background_color": "#ddf2ff",
    "description_text_color": "#000000",
    "main_color": "#bfe6ff",
    "secondary_color": "#4e000f",
    "secondary_hover_color": "#692633",
    "scrollbar_color": "#4e000f #bfe6ff",
    "scrollbar_width": "auto",
    "image_border": "4px solid #111827",
    "ui_text_color": "#ffffff"
};

// candidates that skip the running mate selection screen (e.g. 1788)
const NO_VP_CANDIDATES = new Set([0]);

function normalizeId(val) {
    if (val !== undefined && val !== null && val !== "" && !isNaN(val)) {
        return Number(val);
    }
    return val;
}

// helper function to update mod credits based on the selected scenario
updateCredits = function(id) {
    var targetId = (id !== undefined && id !== null && id !== "") ? id : campaignTrail_temp.election_id;
    if (targetId === undefined || targetId === null || targetId === "") {
        var sel = document.getElementById("election_id");
        if (sel && sel.value) {
            targetId = sel.value;
        }
    }
    
    var cur = (campaignTrail_temp.election_json || []).find(function(el) {
        return el.pk == targetId;
    }) || (campaignTrail_temp.election_json || [])[0];

    if (cur && cur.fields && cur.fields.creator) {
        campaignTrail_temp.credits = cur.fields.creator;
        var els = document.querySelectorAll("#mod_credits, #credits, .mod_credits, .credits, #mod-credits");
        if (els && els.length > 0) {
            els.forEach(function(el) {
                el.innerHTML = cur.fields.creator;
            });
        } else {
            var el = document.getElementById("mod_credits") || document.getElementById("credits");
            if (el) {
                el.innerHTML = cur.fields.creator;
            }
        }
    }
};

// automatically update credits
var _election_id = normalizeId(campaignTrail_temp.election_id);
try {
    Object.defineProperty(campaignTrail_temp, "election_id", {
        get: function() {
            return _election_id;
        },
        set: function(val) {
            _election_id = normalizeId(val);
            updateCredits(_election_id);
        },
        configurable: true,
        enumerable: true
    });
} catch (err) {
    console.log("Property observer fallback", err);
}

// update credits when the election dropdown changes on the start screen
document.addEventListener("change", function(e) {
    if (e.target && (e.target.id === "election_id" || e.target.name === "election_id")) {
        _election_id = normalizeId(e.target.value);
        updateCredits(_election_id);
    }
});

if (typeof $ !== 'undefined') {
    $(document).on("change", "#election_id", function() {
        _election_id = normalizeId($(this).val());
        updateCredits(_election_id);
    });
}

// check when clicking "Continue" and track Back navigation on difficulty screen
var _lastSelectedCandId = null;
var _goingBackFromDifficulty = false;

document.addEventListener("click", function(e) {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest("#election_id_button, #game_start")) {
        var sel = document.getElementById("election_id");
        if (sel && sel.value) {
            _election_id = normalizeId(sel.value);
            updateCredits(_election_id);
        }
    } else if (e.target.closest("#candidate_id_button")) {
        var candSel = document.getElementById("candidate_id");
        if (candSel && candSel.value) {
            _lastSelectedCandId = normalizeId(candSel.value);
            _goingBackFromDifficulty = false;
        }
    } else if (e.target.closest("#opponent_selection_id_back")) {
        var curCand = normalizeId(campaignTrail_temp.candidate_id ?? _lastSelectedCandId);
        if (NO_VP_CANDIDATES.has(curCand)) {
            _goingBackFromDifficulty = true;
        }
    } else if (e.target.closest("#opponent_selection_id_button")) {
        var curCandStart = normalizeId(campaignTrail_temp.candidate_id ?? _lastSelectedCandId);
        if (NO_VP_CANDIDATES.has(curCandStart) && !campaignTrail_temp.running_mate_id) {
            campaignTrail_temp.running_mate_id = curCandStart;
        }
    }
}, true);

// Running mate skipper for no-VP / self-VP scenarios (e.g. 1788)
(function initRunningMateSkipper() {
    var _skipInProgress = false;

    function isSelfVpCandidate(candId) {
        if (candId === undefined || candId === null || candId === "") return false;
        if (NO_VP_CANDIDATES.has(Number(candId))) return true;
        var pairs = (campaignTrail_temp.running_mate_json || []).filter(function(f) {
            return f.fields && f.fields.candidate == candId;
        });
        return pairs.length === 1 && pairs[0].fields.running_mate == candId;
    }

    function checkRunningMateScreen() {
        if (_skipInProgress) return;
        var candButton = document.getElementById("candidate_id_button");
        var rmButton = document.getElementById("running_mate_id_button");
        if (candButton || !rmButton) return;

        var candId = normalizeId(campaignTrail_temp.candidate_id ?? _lastSelectedCandId);
        if (!isSelfVpCandidate(candId)) return;

        _skipInProgress = true;
        try {
            if (_goingBackFromDifficulty) {
                _goingBackFromDifficulty = false;
                var rmBack = document.getElementById("running_mate_id_back");
                if (rmBack) {
                    rmBack.click();
                    return;
                }
            }
            var rmSelect = document.getElementById("running_mate_id");
            if (rmSelect && String(rmSelect.value) !== String(candId)) {
                rmSelect.value = String(candId);
            }
            campaignTrail_temp.running_mate_id = candId;
            rmButton.click();
        } finally {
            setTimeout(function() { _skipInProgress = false; }, 0);
        }
    }

    if (typeof MutationObserver !== "undefined") {
        var target = document.getElementById("game_window") || document.body || document.documentElement;
        if (target) {
            var observer = new MutationObserver(checkRunningMateScreen);
            observer.observe(target, { childList: true, subtree: true });
        }
    }
})();

// this snippet is necessary so mods with custom IDs/PKs can load
// overwrite realityCheck to support loose equality (==) for string/number comparisons
window.realityCheck = function(cand, running_mate) {
  if (!campaignTrail_temp.running_mate_json) return false;
  const pairs = campaignTrail_temp.running_mate_json.map((f) => [
    f.fields.candidate,
    f.fields.running_mate
  ]);
  return pairs.some((pr) => pr[0] == cand && pr[1] == running_mate);
};

// this is so we can use the mod historical data
histFunction = function() {
    updateCredits();
    switch (Number(campaignTrail_temp.election_id)) {
        case 22: // 1996
            HistHexcolour=["#0000FF","#ff0000","#800080","#00C100"];
            HistName=[" Bill Clinton"," Bob Dole"," Ross Perot"," Ralph Nader/Others"];
            HistEV = [379,159,0, 0];
            HistPV = ["47,402,357","39,198,755","8,085,402","1,590,709"];
            HistPVP = ["49.24%","40.71%","8.40%","1.65%"];
            break;
        case 17: // 1984
            HistHexcolour = ["#FF0000", "#0000FF", "#FFFF00"];
            HistName = [" Ronald Reagan"," Walter Mondale"," Others"];
            HistEV = [526, 13, 0];
            HistPV=["54,455,472","37,577,352","620,509"];
            HistPVP=["58.77%","40.56%","0.67%"];
            break;
        case 28: // 1980
            HistHexcolour=[" #FF0000"," #0000FF"," #8c8c88", "#FFFF00"];
            HistName=[" Ronald Reagan"," Jimmy Carter"," John Anderson"," Ed Clark/Others"];
            HistEV=[489,49,0, 0];
            HistPV=["43,899,248","35,481,436","5,719,850", "1,405,483"];
            HistPVP=["50.7%","41.0%","6.6%", "1.7%"];
            break;
        case 19: // 1972
            HistHexcolour=["#ff0000","#0000FF","#FFFF00","#00C100"];
            HistName = [" Richard Nixon"," George McGovern"," John Schmitz"," Dr. Spock/Others"];
            HistEV = [520,17,0,1];
            HistPV = ["47,168,710","29,173,222","1,100,896","301,202"];
            HistPVP = ["60.67%","37.52%","1.42%","0.39%"];
            break;
        case 31: // 1964
            HistHexcolour = ["#0000FF", "#FF0000", "#FFFF00", "#00C100"];
            HistName = [" Lyndon B. Johnson"," Barry Goldwater"," Unpledged electors"," Eric Hass"];
            HistEV = [486, 52, 0, 0];
            HistPV = ["43,129,040", "27,175,754", "210,732", "45,189"];
            HistPVP = ["61.1%", "38.5%", "0.3%", ">0.1%"];
            break;
        case 18: // 1956
            HistHexcolour=["#ff0000","#0000FF","#FFFF00","#00C100"];
            HistName=[" Dwight D. Eisenhower"," Adlai Stevenson II"," T. Coleman Andrews/Others"," Eric Hass"];
            HistEV = [457,73,1,0];
            HistPV = ["35,579,180","26,028,028","370,321","44,450"];
            HistPVP = ["57.37%","41.97%","0.59%","0.07%"];
            break;
        case 23: // 1940
            HistHexcolour=["#0000ff","#ff0000","#00c100","#ffff00"];
            HistName=[" Franklin D. Roosevelt"," Wendell Willkie"," Norman Thomas"," Roger Babson"];
            HistEV = [449,82,0,0];
            HistPV = ["27,313,945","22,347,744","116,599","57,903"];
            HistPVP = ["54.74%","44.78%","0.23%","0.12%"];
            break;
        case 26: // 1932
            HistHexcolour=["#0000FF"," #FF0000"," #b60e38"];
            HistName=[" Franklin D. Roosevelt"," Herbert Hoover"," Norman Thomas/Others"];
            HistEV=[472, 59, 0];
            HistPV=["22,821,277", "15,761,254", "1,169,367"];
            HistPVP=["57.4%" ,"39.7%", "2.9%"];
            break;
        case 2: // 1908
            HistHexcolour = ["#FF0000", "#0000FF", "#00C100", "#FFFF00"];
            HistName = [" William Howard Taft"," William Jennings Bryan"," Eugene V. Debs"," Eugene W. Chafin/Others"];
            HistEV=[321,162,0,0];
            HistPV=["7,678,335","6,408,979","420,852","381,073"];
            HistPVP=["51.57%","43.04%","2.83%","2.55%"];
            break;
        case 27: // 1892
            HistHexcolour = ["#0000ff","#ff0000","#00bf00","#FFFF00"];
            HistName = [" Grover Cleveland"," Benjamin Harrison"," James Weaver"," John Bidwell/Others"];
            HistEV = [277, 145, 22, 0];
            HistPV = ["5,553,898", "5,190,819", "1,026,595", "296,725"];
            HistPVP = ["46.02%", "43.01%", "8.51%", "2.46%"];
            break;
        case 29: // 1888
            HistHexcolour=["#FF0000","#0000FF","#00C100"];
            HistName=[" Benjamin Harrison"," Grover Cleveland"," Clinton B. Fisk/Others"];
            HistEV=[233,168,0];
            HistPV=["5,443,392","5,534,488","405,440"];
            HistPVP=["47.8%","48.6%","3.6%"];
            break;
        case 33: // 1884
            HistHexcolour = ["#0000ff","#ff0000","#FFFF00","#00bf00"];
            HistName = [" Grover Cleveland"," James G. Blaine"," John St. John"," Benjamin Butler/Others"];
            HistEV = [219, 182, 0, 0];
            HistPV = ["4,914,482", "4,856,903", "147,482", "142,064"];
            HistPVP = ["48.85%", "48.28%", "1.50%", "1.42%"];
            break;
        case 1: // 1876
            HistHexcolour = ["#FF0000", "#0000FF", "#00C100"];
            HistName = [" Rutherford B. Hayes"," Samuel J. Tilden"," Peter Cooper"];
            HistEV=[185,184,0,0];
            HistPV=["4,034,142","4,286,808","83,726","13,983"];
            HistPVP=["47.92%","50.92%","0.99%","0.17%"];
            break;
        case 32: // 1872
            HistHexcolour=["#ff0000","#0000ff","#00bf00","#FFFF00"];
            HistName=["Ulysses S. Grant","Horace Greeley","Charles O'Conor","James Black/Others"];
            HistEV=[277,145,0,0];
            HistPV=["3,598,235","2,834,761","18,602","16,080"];
            HistPVP=["55.6%","43.8%","0.3%","0.3%"];
            break;
        case 30: // 1828
            HistHexcolour=[" #0000FF"," #FF0000"];
            HistName=["Andrew Jackson"," John Quincy Adams"];
            HistEV=[178,83];
            HistPV=["638,348","507,440"];
            HistPVP=["55.3%","44.0%"];
            break;
        case 24: // 1800
            HistHexcolour = ["#0000FF","#0000FF","#ff0000","#ff0000"];
            HistName=[" Thomas Jefferson"," Aaron Burr"," John Adams"," Charles Cotesworth Pinckney"];
            HistEV=[73, 73, 65, 64];
            HistPV=["45,511", "-", "29,621", "-"];
            HistPVP=["60.6%", "-", "39.4%", "-"];
            break;
        case 0: // 1788
            HistHexcolour = ["#ff0000","#0000FF"];
            HistName=[" George Washington"," George Washington (Anti-Administration)"];
            HistEV=[69, 0, 65, 64];
            HistPV=["33,460", "-"];
            HistPVP=["100%", "-"];
            break;
    }
};

campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 22,
        "fields": {
            "year": 1996,
            "summary": "<p>The aftershocks of the 1994 Republican Revolution are still reverberating in the 1996 election. With a booming economy, government spending and deficit reduction will be top issues, as well as the conservative “Family Values” culture wars.</p> <ul><li>Bill Clinton attempts to mount a comeback to win a second term by pivoting to the center.</li><li>Bob Dole seeks to finally claim the White House after a lifetime of public service.</li> <li>Ross Perot hopes to learn from the mistakes of his last third party bid with the new Reform Party.</ul>",
            "image_url": "https://thecampaigntrail.net/static/images/1996.jpeg",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://thecampaigntrail.net/static/images/1996advisors.jpeg",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">Articles</h4>The New York Times - <a href=\"https://www.nytimes.com/1996/12/15/magazine/margins-of-error.html/\" target=\"_blank\">Margins of Error</a></br><a href=\"https://ropercenter.cornell.edu/sites/default/files/2018-07/82045.pdf\">Why Most Polls Overestimated Clinton's Margin</a></br><a href=\"https://www.motherjones.com/politics/1996/01/dark-side-what-you-need-know-about-bob-dole/\">The Dark Side: What You Need to Know About Bob Dole</a></br><a href=\"https://www.nationalreview.com/2017/07/chinese-illegally-donated-bill-clinton-reelection-campaign-media-downplayed/\">Not All Foreign-Influence Scandals Are Created Equal</a></br><a href=\"https://www.aei.org/articles/government-shutdowns-and-public-opinion-revisiting-1995-and-2013/\">Government Shutdowns and Public Opinion</a><h4>Books</h4>\nSteve Kornacki - <a href=\"https://www.amazon.com/Red-Blue-1990s-Political-Tribalism/dp/0062438980\" target=\"_blank\">The Red and the Blue: The 1990s and the Birth of Political Tribalism</a></br>\nBob Woodward - <a href=\"https://www.amazon.com/Choice-How-Bill-Clinton-Won/dp/074328514X\" target=\"_blank\">The Choice: How Bill Clinton Won</a></br>\n Michael Nelson - <a href=\"https://www.amazon.com/Clintons-Elections-1992-Birth-Governance/dp/0700629173\" target=\"_blank\">Clinton's Elections: 1992, 1996, and the Birth of a New Era of Governance</a></br>\n Roger Morris - <a href=\"https://www.amazon.com/Partners-Power-Clintons-Their-America/dp/0895263025\" target=\"_blank\">Partners in Power: The Clintons and Their America</a></br>\nBob Dole & Jack Kemp - <a href=\"https://www.amazon.com/Trusting-People-Robert-Dole/dp/0061011533\" target=\"_blank\">Trusting the People</a>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1996deadlock.jpeg",
            "creator": "CTA & Spar-kie with coding help from Mango",
            "display_year": "1996",
            "site_description": "<p>The very best of TCT.net, containing all scenarios hosted on the site, with their full playable sides. This collection was curated by <a href=https://strawberrymaster.github.io/womble target=blank>womble</a>, and includes engine patches to ensure all scenarios run smoothly.</p>"
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 17,
        "fields": {
            "year": 1984,
            "summary": "<p>At the outset of the 1984 campaign, the American people don’t seem ready for a change in leadership. President Ronald Reagan benefits from a sense of national prosperity after a rocky start to his term, while Democratic challenger Walter Mondale emerges weakened from a contested Democratic primary after years of carrying water for the unpopular Jimmy Carter.</p><p>The ballooning deficit, national defense, and the incumbent’s age are widely acknowledged and controversial issues, but enough Americans feel better than they did four years ago for Reagan to hold the advantage.</p>",
            "image_url": "https://thecampaigntrail.net/static/images/1984.png",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://thecampaigntrail.net/static/images/1984advisors.png",
            "recommended_reading": "<h4 style='margin-top: 0.5em;'>The Reagan Presidency and the 1984 Campaign</h4><p>Jane Mayer and Doyle McManus - <a href='https://archive.org/details/landslideunmakin0000maye_p8r6/page/n5/mode/2up' target='_blank'>Landslide: the Unmaking of the President, 1984-1988</a><br>Jules Witcover and Jack Germond - <a href='https://archive.org/details/wakeuswhenitsove00germ/page/n5/mode/2up' target='_blank'>Wake Us When It's Over: Presidential Politics of 1984</a><br>Peter Goldman and Tony Fuller - <a href='https://archive.org/details/questforpreside00gold/page/n5/mode/2up' target='_blank'>The Quest for the Presidency 1984</a><br><a href='https://en.wikisource.org/wiki/Psychological_Operations_in_Guerrilla_Warfare' target='_blank'>Psychological Operations in Guerilla Warfare</a></p><h4>By the Candidates</h4><p>Walter Mondale &amp; David Hage - <a href='https://www.upress.umn.edu/9780816691661/the-good-fight/' target='_blank'>The Good Fight: A Life in Liberal Politics</a><br>Ronald Reagan - <a href='https://www.reaganfoundation.org/store/products/an-american-life-the-autobiography-by-ronald-reagan' target='_blank'>An American Life: The Autobiography</a></p>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://www.jetsimon.com/public/static/images/2012-no-majority.jpg",
            "creator": "GREELEY",
            "display_year": "1984",
            "is_historical": true
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 28,
        "fields": {
            "year": 1980,
            "summary": "<p>The 1980 campaign is defined by national malaise. An economic recession and hostage crisis in Iran has lurched the nation rightward and split the Democratic Party.</p><ul><li>Ronald Reagan enters the race as the tentative frontrunner, with his sunny optimism and orthodox conservatism growing increasingly palatable to an anxious country.</p><ul><li>Jimmy Carter faces a tough fight for re-election after a dismal four years.</p><ul><li>Liberal Republican John Anderson aims to pick off disaffected moderates in both parties.</p>",
            "image_url": "https://thecampaigntrail.net/static/images/1980/dfRVroI.jpeg",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://thecampaigntrail.net/static/images/1980/eprph5t.jpeg",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">1980 Campaign</h4>Rick Perlstein - <a href=\"https://www.amazon.com/Reaganland-Americas-Right-Turn-1976-1980/dp/1476793050\" target=\"_blank\">Reaganland</a><br>Jack Germond & Jules Witcover - <a href=\"https://archive.org/details/bluesmokemirrors00germ/page/n7/mode/2up\" target=\"_blank\">Blue Smoke and Mirrors</a><br>Andrew Busch - <a href=\"https://archive.org/details/reagansvictorypr0000busc\" target=\"_blank\">Reagan's Victory</a><br>Elizabeth Drew - <a href=\"https://www.amazon.com/Portrait-Election-1980-Presidential-Campaign/dp/0671430343\" target=\"_blank\">Portrait of an Election</a><br>NBC Nightly News Campaign 1980 - <a href=\"https://youtu.be/kgwjOM3gYWA\" target=\"_blank\">July </a><a href=\"https://youtu.be/RWPNHT1ecvE\" target=\"_blank\"> August </a><a href=\"https://youtu.be/VTOIA_zLHsY\" target=\"_blank\"> September </a></a><a href=\"https://youtu.be/hU5OYQkUFvs\" target=\"_blank\"> October </a><br><h4>Ronald Reagan</h4>Lou Cannon - <a href=\"https://www.amazon.com/Ronald-Reagan-Politics-Lou-Cannon/dp/1586482637\" target=\"_blank\">Ronald Reagan: A Life in Politics</a><br>Max Boot - <a href=\"https://www.amazon.com/Reagan-Life-Legend-Max-Boot/dp/0871409445\" target=\"_blank\">Reagan: His Life and Legend</a><br><h4>Jimmy Carter</h4>Jonathan Alter - <a href=\"https://www.amazon.com/His-Very-Best-Jimmy-Carter/dp/1501125486\" target=\"_blank\" >His Very Best: Jimmy Carter, A Life</a><br>Kai Bird - <a href=\"https://www.amazon.com/Outlier-Unfinished-Presidency-Jimmy-Carter/dp/0451495233\" target=\"_blank\" >The Outlier</a><h4>John Anderson</h4>Frank Smallwood - <a href=\"https://archive.org/details/othercandidatest00smal\" target=\"_blank\">The Other Candidates</a><br>Mark Bisnow - <a href=\"https://archive.org/details/diaryofdarkhorse0000bisn/page/n5/mode/2up\" target=\"_blank\">Diary of a Dark Horse</a>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1980/eGqF6QQ.png",
            "creator": "CTA",
            "display_year": "1980",
            "is_historical": true
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 19,
        "fields": {
            "year": 1972,
            "display_year": "1972",
            "summary": "<p>The 1972 election begins with President Nixon leading in the polls. While he currently has a strong advantage, Richard Nixon has faced criticism over his divisive political style. George McGovern, a liberal Democrat, is widely expected to lose in a landslide. McGovern not only has to heal the wounds of the nation, but also within his party. Some hot issues are wage and price controls, Vietnam, busing, and arms control.</p><p>In the real world, the break-in at the Watergate Hotel in June 1972 led to the resignation of Nixon in 1974.",
            "image_url": "https://thecampaigntrail.net/static/images/1972.jpeg",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://thecampaigntrail.net/static/images/1972advisors.jpeg",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">Books</h4><a href=\"https://www.amazon.com/Loathing-Campaign-Harper-Perennial-Classics/dp/0007204485\" target=”_blank”>Hunter S. Thompson - Fear and Loathing on the Campaign Trail '72</a></br><a href=\"https://www.amazon.com/Nixonland-Rise-President-Fracturing-America/dp/074324303X\" target=”_blank”>Rick Perlstein - Nixonland</a></br><a href=\"https://www.amazon.com/Boys-Bus-Timothy-Crouse/dp/0812968204\" target=”_blank”>Timothy Crouse - The Boys on the Bus</a></br><a href=\"https://www.amazon.com/Eighteen-Day-Running-Mate-McGovern-Eagleton/dp/0300176295\" target=”_blank”>Joshua Glasser - The Eighteen-Day Running Mate: McGovern, Eagleton, and a Campaign in Crisis</a></br><a href=\"https://www.amazon.com/Emerging-Republican-Majority-Kevin-Phillips/dp/0870000586\" target=”_blank”>Kevin Phillips - The Emerging Republican Majority</a></br><a href=\"https://www.amazon.com/Right-start-chronicle-McGovern-campaign/dp/0812903722\" target=”_blank”>Gary Hart - Right from the Start: A Chronicle of the McGovern Campaign</a></br><a href=\"https://www.amazon.com/Nixon/dp/B0D9LT6NX7\" target=”_blank”>Stephen Ambrose - Nixon</a><h4>Articles</h4><a href=\"https://www.npr.org/2012/08/04/157670201/the-thomas-eagleton-affair-haunts-candidates-today/\" target=”_blank”>The Thomas Eagleton Affair Haunts Candidates Today</a></br><a href=\"https://www.washingtonpost.com/history/2022/10/29/nixon-mcgovern-1972-young-voters/\" target=”_blank”><em>Americans under 21 first voted 50 years ago. It didn’t go as expected.</em></a></br><a href=\"https://www.politico.com/news/magazine/2024/09/01/richard-nixon-kamala-harris-economy-00176374/\" target=”_blank”>When Richard Nixon Wrecked the Economy</a></br><a href=\"https://nsarchive2.gwu.edu/NSAEBB/NSAEBB264/\" target=”_blank”>Audio of Nixon-Kissinger Tapes - The National Security Archive</a>",
            "has_visits": 1,
            "creator": "CTA & Atom_Heart_Mother with coding help from Mango and Obummer",
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1972deadlock.jpeg"
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 31,
        "fields": {
            "year": 1964,
            "summary": "<p>Less than one year after the assassination of John F. Kennedy, America prepares to head to the polls. President Lyndon B. Johnson enters 1964 with the wind on his back, and well into the process of creating his \"Great Society.\" From civil rights to disorder in the streets and Vietnam, LBJ has had to juggle enough for two terms in one year. Now, he must stem the momentum of conservative senator Barry Goldwater, who has overrun the Republican Party.\n</p><p>President Johnson is expected to beat Senator Goldwater in a landslide of historic proportions.\n</p>",
            "image_url": "https://thecampaigntrail.net/static/images/1964/GGyYbBz.png",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://thecampaigntrail.net/static/images/1964/rvAUDCf.png",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">Campaign 1964</h4>Rick Perlstein - <a href=\"https://a.co/d/0g1SQy35\" target=\"_blank\">Before the Storm</a><br>J. William Middendorf II - <a href=\"https://a.co/d/0ag6wsid\" target=\"_blank\">A Glorious Disaster</a><br>Nancy Beck Young - <a href=\"https://a.co/d/07wSqYSY\" target=\"_blank\">Two Suns of the Southwest</a></a><br>Robert Mann - <a href=\"https://a.co/d/04J3bsYd\" target=\"_blank\">Daisy Petals and Mushroom Clouds: The Ad That Changed American Politics</a><br>Theodore H. White - <a href=\"https://a.co/d/03qjneTO\" target=\"_blank\">The Making of the President 1964</a><br><h4>Lyndon B. Johnson</h4>Michael Beschloss - <a href=\"https://a.co/d/0as1xw7A\" target=\"_blank\">Taking Charge: The Johnson White House Tapes 1963-1964</a><br>Robert Caro - <a href=\"https://a.co/d/0fQ1izk1\" target=\"_blank\">Passage of Power</a><br><h4>Barry Goldwater</h4>Lee Edwards - <a href=\"https://a.co/d/0fitwnxS\" target=\"_blank\" >Goldwater: The Man Who Made A Revolution</a><br>Rob Wood & Dean Smith - <a href=\"https://a.co/d/0f4AX0cb\" target=\"_blank\" >Barry Goldwater: The Biography Of A Conservative</a><h4>Other Resources</h4>Arizona State University - <a href=\"https://prism.lib.asu.edu/collections/76351\" target=\"_blank\">Barry Goldwater Speeches</a><br>Goldwater64 - <a href=\"https://goldwater64.omeka.net/\" target=\"_blank\">Goldwater 1964 Papers</a>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1964/deadlock.jpg",
            "creator": "Neo",
            "display_year": "1964"
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 18,
        "fields": {
            "year": 1956,
            "summary": "<p>This 1956 election can best be defined by its lack of urgency. The war in Korea has come to a swift end, as inflation has cooled significantly from its highs 5 years ago. <ul><li>Despite his lofty lead, President Eisenhower is dealing with concerns regarding his age and fitness, as well as unfolding crises abroad.</li><li>Governor Stevenson is an energetic campaigner and a favorite of his party's base, although he is well aware victory is out of the question.</li></ul></p>",
            "image_url": "https://thecampaigntrail.net/static/images/1956.png",
            "winning_electoral_vote_number": 266,
            "advisor_url": "https://thecampaigntrail.net/static/images/1956advisors.png",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">1956 Election Books and Links</h4>William I. Hitchcock - <a href=\"https://www.amazon.com/Age-Eisenhower-America-World-1950s/dp/1439175667\" target=\"_blank\">The Age of Eisenhower</a><br>John Barlow Martin - <a href=\"https://www.amazon.com/Adlai-Stevenson-World-Life/dp/0385121792\" target=\"_blank\">Adlai Stevenson and the World</a><br>David Halberstam - <a href=\"https://www.amazon.com/Fifties-David-Halberstam/dp/0449909336\" target=\"_blank\">The Fifties</a><br>Fredrik Logevall - <a href=\"https://www.amazon.com/JFK-Coming-American-Century-1917-1956/dp/0812997131\" target=\"_blank\">JFK</a><br><a href=\"https://www.presidency.ucsb.edu/documents/republican-party-platform-1956\" target=\"_blank\">The Republican Party Platform of 1956</a><br><a href=\"https://www.presidency.ucsb.edu/documents/address-accepting-the-presidential-nomination-the-democratic-national-convention-chicago\" target=\"_blank\">Adlai Stevenson's 1956 Acceptance Speech</a><br><a href=\"https://www.politico.com/magazine/story/2017/05/14/when-jfk-won-by-losing-215115/\" target=\"_blank\">When JFK Won by Losing </a>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1956nomajority",
            "creator": "Mango",
            "display_year": "1956"
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 23,
        "fields": {
            "year": 1940,
            "summary": "<p>War rages in Europe, while President Franklin Roosevelt has used his last two terms in office to push for sweeping progressive reforms, including Social Security and public works projects. Wendell Willkie has left the Democratic Party to lead the Republicans against Roosevelt’s unprecedented third term effort.\n</p><ul><li>Roosevelt will need to walk the line on foreign policy with an isolationist public, defend his decision to seek a third term, and champion his program of the last 8 years.</li><li>Willkie must convince and unite a suspicious Republican Party and bring together the internationalist and isolationist wings of his new home against the third term.\n</li></ul>",
            "image_url": "https://thecampaigntrail.net/static/images/1940.png",
            "winning_electoral_vote_number": 266,
            "advisor_url": "https://thecampaigntrail.net/static/images/1940advisors.jpeg",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">Roosevelt, Willkie, and the 1940 Election</h4><a href=\"https://www.amazon.com/Third-Term-FDR-Presidential-Elections/dp/0700624023\" target=”_blank”>John W. Jeffries - A Third Term for FDR: The Election of 1940</a></br><a href=\"https://a.co/d/0haQr35H\" target=”_blank”>Sarah Dunn - 1940: FDR, Willkie, Lindbergh, Hitler—The Election Amid the Storm</a></br><a href=\"https://a.co/d/0gCFlAat\" target=”_blank”>Richard Moe - Roosevelt's Second Act: The Election of 1940 and the Politics of War</a></br><a href=\"https://https://a.co/d/045phVf5\" target=”_blank”>David Levering Lewis - The Improbable Wendell Willkie</a></br><a href=\"https://a.co/d/0iFgx2UB\" target=”_blank”>Jean Edwards Smith - FDR </a></br><a href=\"https://a.co/d/044SNVtA\" target=”_blank”> Charles Peters - Five Days in Philadelphia</a><h4>Links</h4><a href=\"https://www.jstor.org/stable/273357/\" target=”_blank”> Military Segregation and the 1940 Presidential Election</a></br><a href=\"https://www.jstor.org/stable/2126521\" target=”_blank”><em> The Willkie Campaign: An Unfortunate Chapter in Republican Leadership</em></a></br><a href=\"https://news.gallup.com/vault/193148/gallup-vault-war-stirred-support-roosevelt-third-term.aspx/\" target=”_blank”>Gallup Vault: War Stirred Support for Roosevelt's Third Term</a>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1960-no-majority-photo.jpg",
            "creator": "Neo and RouteVenus with writing help from CTA",
            "display_year": "1940"
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 27,
        "fields": {
            "year": 1892,
            "summary": "<p>The 1892 campaign is a most unusual one -- an unprecedented rematch between a current President and a former President. The growing farm revolt in the form of the Populist Party has set the stage for an uncertain campaign.</p><ul><li>Cleveland will run a campaign focused on sound money policy and lowering the tariff schedule.</li><li>Harrison hopes to win back public support after much backlash following the Panic of 1890</li><li>Weaver will benefit from disaffected voters in favor of bimetalism, especially out west.</li></ul>",
            "image_url": "https://thecampaigntrail.net/static/images/1892/1892.png",
            "winning_electoral_vote_number": 223,
            "advisor_url": "https://thecampaigntrail.net/static/images/1892/advisors.png",
            "recommended_reading": "<h4 style='margin-top: 0.5em;'>General Resources</h4><p>USElectionAtlas -- <a href='https://uselectionatlas.org/RESULTS/national.php?f=0&year=1892' target='_blank'>1892 Presidential General Election Results</a></p><p>HarpWeek -- <a href='https://elections.harpweek.com/1892/Overview-1892-1.asp' target='_blank'>1892 | Cleveland vs. Harrison vs. Weaver</a></p><h4 style='margin-top: 0.5em;'>Books</h4><p>Charles Musser -- <a href='https://www.amazon.com/Politicking-Emergent-Media-Presidential-Elections/dp/0520292731' target='_blank'>Politicking and Emergent Media: US Presidential Elections of the 1890s</a></p><p>George Knoles -- The Presidential Campaign and Election of 1892</p>",
            "has_visits": 0,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1896-no-majority.jpg",
            "creator": "ItsAstronomical and Horrificnecktieenjoyer",
            "display_year": "1892",
            "is_historical": true
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 29,
        "fields": {
            "year": 1888,
            "summary": "<p>Discussion of the 1888 election is dominated by the age-old political debate on tariff policy.</p><ul><li>Benjamin Harrison, heir to a powerful political family, seeks to reestablish Republican dominance after the aberration of 1884.</li><li>Grover Cleveland has an outstanding record of personal integrity, but has alienated many groups over the course of his term.</li></ul>",
            "image_url": "https://thecampaigntrail.net/static/images/1888/1888.png",
            "winning_electoral_vote_number": 201,
            "advisor_url": "https://thecampaigntrail.net/static/images/1888/advisors.png",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">The 1888 Election</h4><a href=\"https://www.presidency.ucsb.edu/statistics/elections/1888\" target=\"_blank\">Detailed Results (UCSB American Presidency Project)</a><br><a href=\"https://guides.loc.gov/presidential-election-1888\" target=\"_blank\">Presidential Election of 1888: A Resource Guide (Library of Congress)</a><br><a href=\"https://www.smithsonianmag.com/history/the-vote-that-failed-159427766/\" target=\"_blank\">The Vote That Failed (Smithsonian Magazine)</a><br><a href=\"https://www.senate.gov/artandhistory/history/minute/Quay_1888PresidentialElection.htm\" target=\"_blank\">Matthew Quay and the 1888 Presidential Election (senate.gov Historical Highlights)</a><br><br><h4 style=\"margin-top: 0.5em;\">Benjamin Harrison</h4><a href=\"https://www.loc.gov/collections/benjamin-harrison-papers/about-this-collection/\" target=\"_blank\">Benjamin Harrison Papers (Library of Congress)</a><br><a href=\"https://bhpsite.org\" target=\"_blank\">Home Page, Benjamin Harrison Presidential Site</a><br><a href=\"https://millercenter.org/president/bharrison/campaigns-and-elections\" target=\"_blank\">Benjamin Harrison: Campaigns and Elections (Miller Center)</a><br><a href=\"https://www.whitehousehistory.org/the-life-and-presidency-of-benjamin-harrison\" target=\"_blank\">The Life and Presidency of Benjamin Harrison (White House Historical Association)</a><br><br><h4 style=\"margin-top: 0.5em;\">Grover Cleveland</h4><a href=\"https://www.loc.gov/collections/grover-cleveland-papers/about-this-collection/\" target=\"_blank\">Grover Cleveland Papers (Library of Congress)</a><br><a href=\"https://presidentcleveland.org/president-clevelands-biography/president-clevelands-biography-2/\" target=\"_blank\">President Cleveland's Biography (Grover Cleveland Birthplace Memorial Association)</a><br><a href=\"https://millercenter.org/president/cleveland\" target=\"_blank\">Grover Cleveland: Campaigns and Elections (Miller Center)</a><br><a href=\"https://www.whitehousehistory.org/bios/grover-cleveland\" target=\"_blank\">The Life and Presidency of Grover Cleveland (White House Historical Association)</a>",
            "has_visits": 0,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1888/deadlock.jpeg",
            "creator": "Martha and ConjunctionJunction3",
            "display_year": "1888"
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 2,
        "fields": {
            "year": 1908,
            "summary": "<p>President Roosevelt's self-imposition of term limits means that the 1908 campaign is wide open. William Howard Taft and William Jennings Bryan have both secured their parties' nominations with relative ease as they head into the fall elction.</p><ul><li>Taft runs as Roosevelt's handpicked successor, and will attempt to appease progressives and conservatives.</li><li>Bryan emphasizes a reformist platform in his third run for the office, as the currency issue becomes moot.</li></ul>",
            "image_url": "https://thecampaigntrail.net/static/images/1908.png",
            "winning_electoral_vote_number": 242,
            "advisor_url": "https://thecampaigntrail.net/static/images/advisors.png",
            "recommended_reading": "<h4 style='margin-top: 0.5em;'>Books and Links</h4><a href='https://archive.nytimes.com/www.nytimes.com/library/politics/camp/whouse/convention-ra.html#1908' target='_blank'><i> The New York Times</i> - 1908 Convention Coverage</a><br><a href='https://elections.harpweek.com/1908/Overview-1908-1.asp' target='_blank'>HarpWeek | 1908 Overview</a><br> Donald F. Anderson -- William Howard Taft: A Conservative's Conception of the Presidency<br>Paul W. Glad -- <a href='https://archive.org/details/trumpetsoundethw0000glad' target='_blank'>The trumpet soundeth: William Jennings Bryan and his democracy, 1896-1912</a>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://www.jetsimon.com/public/static/images/1896-no-majority.jpg",
            "creator": "ItsAstronomical",
            "display_year": "1908",
            "is_historical": true
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 33,
        "fields": {
            "year": 1884,
            "summary": "<p>Eight years after the hotly-contested election of 1876, in which Reconstruction ended and Democrats nearly won the White House, the Democratic Party looks to bring an end to Republican rule as President Arthur steps out of office.</p><ul><li>Grover Cleveland will have to capitalize on his promises of reform, and bring together a coalition of disaffected Republicans dissatisfied with his opponent's corruption to avenge Tilden.</li><li>James G. Blaine must hit on the topics of reform and tariffs, while keeping the election focused on the issues and distracting from his own scandals to keep Republican dominance in the White House.</li></ul>",
            "image_url": "https://thecampaigntrail.net/static/images/1884/cleveland_blaine.png",
            "winning_electoral_vote_number": 201,
            "advisor_url": "https://thecampaigntrail.net/static/images/1884/cleveland_advisor_image.png",
            "recommended_reading": "<h4 style='margin-top: 0.5em;'>Sources</h4><p>Rum, Romanism and Rebellion: The Making of a President 1884 - Mark Wahlgren Summers (2000)</p><p>The Halpin Affair: How Cleveland Went from Scandal to Success - Courtney Huck (2017)</p><p>The Attempt to Revive War Sentiment in the Election Campaign of 1884 - Ruth Evelyn Gilley (1932)</p><p>Markets, Morality, and the Media: The Election of 1884 and the Iconography of Progressivism<br>- Richard R. John, in America at the Ballot Box: Elections and Political History, ed. Gareth Davies and Julian E. Zelizer, pp. 75-97 (2018)</p><p>The Campaign Book of the Democratic Party - Democratic National Committee (1885)</p><p>A Man of Iron: The Turbulent Life and Improbable Presidency of Grover Cleveland - Troy Senik (2022)</p><p>The Writings and Speeches of Grover Cleveland - Grover Cleveland (1892)</p><p>James G. Blaine: Architect of Empire - Edward P. Grapol (1999)</p><p>The Writings and Speeches of Grover Cleveland - Grover Cleveland (1892)</p><p>Grover Cleveland: A Study in Courage - Allan Nevins (1933) to the bibliography?</p>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1896-no-majority.jpg",
            "creator": "Roniius and ItsAstronomical",
            "is_historical": 1,
            "display_year": "1884",
            "recommended_reading_enabled": true
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 1,
        "fields": {
            "year": 1876,
            "summary": "<p>The 1876 presidential election season opens with Republican Rutherford Hayes slightly behind Democrat Samuel Tilden as they face off in a high-turnout election. Key issues of this race include reconstruction, tariffs, and corruption, with the shadow of the Grant Administration looming large. Can Hayes secure yet another term of Republican dominance, or can Tilden flip the script? </p><p>In the real world, the results of this election were heavily disputed, with an Electoral Commission deciding the outcome and rumors of a ''Compromise of 1877'' lingering to this day.</p>",
            "image_url": "https://itsastronomical.com/assets/1876/1876.png",
            "winning_electoral_vote_number": 185,
            "advisor_url": "https://thecampaigntrail.net/static/images/1876advisors.jpg",
            "recommended_reading": "<h4 style='margin-top: 0.5em;'>General Resources</h4><p>Library of Congress and US Election Atlas are always great sources to start with</p><a href='https://uselectionatlas.org/RESULTS/national.php?year=1876&f=0' target='_blank'>US Election Atlas - 1876 Presidential General Election Results</a><br><a href='https://guides.loc.gov/presidential-election-1876/' target='_blank'>Library of Congress - 1876 Presidential Election</a><h4>Acceptance Letters</h4><a href='https://www.rbhayes.org/hayes/1876-acceptance-speech/'>Rutherford B. Hayes Presidential Library & Museums - Governor Hayes' 1876 Acceptance Letter</a><br><a href='https://www.loc.gov/resource/rbpe.12804500/?st=text'>Library of Congress - Tilden's 1876 Letter of Acceptance</a><h4>Books</h4><a href='https://archive.org/details/byonevotedispute0000holt/mode/2up?view=theater'> Holt, Michael F. - By One Vote: The Disputed Presidential Election of 1876</a>",
            "has_visits": 0,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1896-no-majority.jpg",
            "creator": "ItsAstronomical",
            "is_historical": true
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 32,
        "fields": {
            "year": 1872,
            "summary": "<p>With Klan violence persisting even after the passage of the 15th Amendment and the Enforcement Acts, America is wracked with indecision over the future of reconstruction. Major issues include the Klan, civil service reform, and each candidate's character. </p><ul><li>Ulysses S. Grant must defend his record in the South while remaining presidential and relying on the Republican machine.</li><li>Horace Greeley must use the twin issues of reconstruction and reform to unite his fragile coalition of reformists and Democrats and avoid scandal.</li></ul>",
            "image_url": "https://thecampaigntrail.net/static/images/1872/ollAGI1.png",
            "winning_electoral_vote_number": 177,
            "advisor_url": "https://thecampaigntrail.net/static/images/1872/QrZVWNm.png",
            "recommended_reading": "<h4 style=\\\"margin-top: 0.5em;\\\">General Resources</h4> New York Times and New York Tribune Archives<br><a href=\\\"https://archive.org/details/historyofamerica02schl/\">History of American Presidential Elections, 1789 - 1968</a><br><h4>Ulysses S. Grant</h4> Ronald C. White: American Ulysses -- A Life of Ulysses S. Grant<br>Charles W. Calhoun -- The Presidency of Ulysses S. Grant<br>Ron Chernow -- Grant<br>Jean Edward Smith -- Grant<br> <h4>Horace Greeley and the Liberal Republicans</h4>\nAndrew L. Slap -- The Doom of Reconstruction: The Liberal Republicans in the Civil War Era<br>James M. Lundberg, Horace Greeley -- Print, Politics, and the Failure of American Nationhood<br><h4>Reconstruction</h4> Eric Foner -- Reconstruction: America's Unfinished Revolution <br> <a href=\\\"https://archive.org/details/retreatfromrecon0000gill/\">William Gillette -- Retreat From Reconstruction</a>\n",
            "has_visits": 1,
            "no_electoral_majority_image": "https://www.jetsimon.com/public/static/images/1896-no-majority.jpg",
            "creator": "uglidoll",
            "is_historical": true,
            "display_year": "1872",
            "recommended_reading_enabled": true
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 30,
        "fields": {
            "year": 1828,
            "summary": "<p>The 1828 election will be a rematch between two of the most starkly contrasted personalities in America. General Jackson, a war hero with little formal education, presents himself as the champion of the common man. Meanwhile, President Adams, heir to the country's greatest political dynasty, trades on his reputation as a statesman and intellectual - even if those characteristics aren't doing him much good this year.</p><p>Allegations of a corrupt bargain that allowed Adams to win the presidency four years ago are contributing to a fiercely anti-incumbent mood, and mudslinging on both sides abounds.</p>",
            "image_url": "https://thecampaigntrail.net/static/images/1828/BxVuSOh.png",
            "winning_electoral_vote_number": 131,
            "advisor_url": "https://thecampaigntrail.net/static/images/1828/XkB31hu.png",
            "recommended_reading": "<h4 style=\\\"margin-top: 0.5em;\\\">The Candidates and the Election</h4><a href=\\\"https://archive.org/details/birthofmodernpol00lynn\\\" target=\\\"_blank\\\">Lynn H. Parsons - The Birth of Modern Politics: Andrew Jackson, John Quincy Adams, and the election of 1828</a><br><a href=\\\"https://www.amazon.com/Andrew-Jackson-Robert-V-Remini/dp/0060801328?crid=FVGNZV1NXEM2&amp;dib=eyJ2IjoiMSJ9.LNAUmBdRQEAhFWpIVT2ji1mybV83k9hM0TyWL_Ci7s2RzJ4-QSMeWty4ru18GjG9MZEWOOzwGsdOGKXeSNx-doem-Ot3VTlAZ9491nb5gbGLZl_OgD2NaG8YdIXbq7uzB8bxzQgvfHtP0CMklWCcmUJK98prWnld3f5xMxzux6CyTSl_4-NGnshtktSVfiurSNzTsQOPkmH0Y8yNtFynWLSIoA-xD2ADABzcywGX9DA.ffyEyTiZpc5Vjsj3-EN_4d8qwCK5f35ZAwYI_7Sl0V0&amp;dib_tag=se&amp;keywords=robert+remini+andrew+jackson&amp;qid=1783050026&amp;s=books&amp;sprefix=robert+remini+andrew+jackso%2Cstripbooks%2C415&amp;sr=1-3\\\" target=\\\"_blank\\\">Robert Remini - Andrew Jackson</a><br><a href=\\\"https://www.amazon.com/John-Quincy-Adams-American-Visionary-ebook/dp/B00DB32RAE?dib=eyJ2IjoiMSJ9.lTsPom_cAdiLV2c7GvLIHCo-trAfaFysgiNnR2VAhwfUdqdzV5ZQ-7o3i7P0Xejb0p-B9xZHmbkbsaOZmrOR-o0RP623XS1bnGoV_X8uMsX8MVDvMaNoRonqFUExV4Ys4xfnx6fxJ_N8d4HVEJHfkZe6gWbiWLq00nEEDRiltioo4pNLSxZyZxQL54FQuhxoU8hLxaUIZPilmO0qwhwmZbhmkwvCqYX8Qw1HdPYggSzUlk_tvtal9MkLcj0nHWL9HQ1oeV2lbmQuFKpe19KcFbr8h6tkJnjcSoeUYKsv1Zo.h4J4kdjOKVbCz1Tss4S64IPCAYYEljfGBc9ppbU4328&amp;dib_tag=se&amp;keywords=john+quincy+adams&amp;qid=1783049915&amp;s=books&amp;sr=1-9\\\" target=\\\"_blank\\\">James Traub - John Quincy Adams: American Visionary</a><br><a href=\\\"https://www.masshist.org/jqadiaries/php/\\\" target=\\\"_blank\\\">The Diary of John Quincy Adams</a>",
            "is_historical": true,
            "has_visits": 0,
            "no_electoral_majority_image": "https://www.jetsimon.com/public/static/images/1896-no-majority.jpg",
            "creator": "GREELEY",
            "display_year": "1828"
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 24,
        "fields": {
            "year": 1800,
            "display_year": "1800",
            "summary": "<p>The young American Republic roils amid international hostility, growing internal tensions, and questions about the federal government's role in enforcing order and controlling speech.</p>\n<ul><li>\nThomas Jefferson must make the case for a less restrictive federal government while avoiding controversy and fending off various schemes to thwart the democratic process.\n</li><li>\nJohn Adams must defend the unpopular Alien and Sedition Acts and his negotiations with France without being destroyed by the deep divisions within the Federalist camp.\n</li></ul>",
            "image_url": "https://thecampaigntrail.net/static/images/1800/zoThlZ6.png",
            "winning_electoral_vote_number": 70,
            "advisor_url": "https://thecampaigntrail.net/static/images/1800/qc8D16N.png",
            "recommended_reading": "<h4 style='margin-top: 0.5em;'>General Resources</h4>Stanley Elkins, Eric McKitrick -- <a href='https://www.google.com/books/edition/The_Age_of_Federalism/IVASDAAAQBAJ' target='_blank'>The Age of Federalism</a><br>Gordon Wood -- <a href='https://academic.oup.com/book/47392' target='_blank'>Empire Of Liberty: A History of the Early Republic, 1789–1815</a><br>Page Smith -- <a href='https://www.archive.org/details/johnadams02smit' target='_blank'>John Adams</a><br>Dumas Malone -- <a href='https://archive.org/details/jeffersonhistime03malo' target='_blank'>Jefferson and his time, Volume III : Jefferson and The Ordeal of Liberty</a><br>Edward J. Larson -- <a href='https://www.google.com/books/edition/A_Magnificent_Catastrophe/MXcCdlmwwecC?hl=en' target='_blank'>Magnificent Catastrophe: The Tumultuous Election of 1800, America’s First Presidential Campaign</a><br>John P. Kaminski -- <a href='https://csac.history.wisc.edu/publications-2/biographies/' target='_blank'>George Clinton: Yeoman Politician of the New Republic</a><br>",
            "has_visits": 1,
            "creator": "QuoProQuid",
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1800/gS1Jjjv.png",
            "is_historical": true
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 0,
        "fields": {
            "year": 1788,
            "summary": "<p>The Articles of Confederation have failed. State governments, anxious to maintain their own power, grant the Congress little respect. The federal government cannot raise funds, cannot resolve its debts, cannot control commerce nor resolve internal disputes. An effort to resolve these deficiencies have resulted not in amendments but an entirely new constitution - not ordained by God, but one drafted, hastily, to address the crisis unfolding.</p><p>As critics pick apart the Constitution’s deficiencies, its supporters pin their hopes on one man. They pray that this singular figure may temporarily paper over the Nation’s divisions, and allow not merely ratification but success in a thus-far disappointing experiment in self-governance.</p>",
            "image_url": "https://thecampaigntrail.net/static/images/1788/1788.png",
            "winning_electoral_vote_number": 35,
            "advisor_url": "https://thecampaigntrail.net/static/images/1788/advisors.png",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">Further Reading</h4><a href=\"https://archive.org/details/georgewashington0000flex_q2y4/page/172/mode/2up\" target=\"_blank\">\"George Washington and the new nation, 1783-1793\" by James Thomas Flexner</a><br><a href=\"https://www.publishersweekly.com/9780374175269\" target=\"_blank\">\"An Imperfect God: George Washington, His Slaves, and the Creation of America\"</a>",
            "has_visits": 0,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1788/washington.png",
            "creator": "QuoProQuid",
            "display_year": "1788",
            "is_historical": false
        }
    },
    {
        "model": "campaign_trail.election",
        "pk": 26,
        "fields": {
            "year": 1932,
            "summary": "<p>The depths of the Great Depression have opened up new possibilities in American life. New York Governor and establishment scion Franklin Roosevelt is proposing unprecedented government intervention into the economy, while embattled President Herbert Hoover argues his steady hand is beginning to right the ship.</p>\n\n<p>With one in every four Americans out of work, economic issues are paramount in the 1932 campaign. In the real world, this race was a realignment election, ushering in half a century of Democratic dominance.</p>",
            "image_url": "https://thecampaigntrail.net/static/images/1932/9LEafaz.jpeg",
            "winning_electoral_vote_number": 266,
            "advisor_url": "https://thecampaigntrail.net/static/images/1932/r6S1Xwl.png",
            "recommended_reading": "<h4 style=\"margin-top: 0.5em;\">1932 Election Books</h4>Donald A. Ritchie - <a href=\"https://kansaspress.ku.edu/9780700616879/\" target=\"_blank\">Electing FDR: The New Deal Campaign of 1932</a></br>Scott Martelle - <a href=\"https://www.washingtonindependentreviewofbooks.com/bookreview/1932-fdr-hoover-and-the-dawn-of-a-new-america\" target=\"_blank\">1932: FDR, Hoover, and the Dawn of a New America</a><h4>Roosevelt</h4>Jean Edward Smith - <a href=\"https://www.penguinrandomhouse.com/books/169093/fdr-by-jean-edward-smith/\" target=\"_blank\">FDR</a></br>H.W. Brands - <a href=\"https://www.amazon.com/Traitor-His-Class-Privileged-Presidency/dp/0307277941\" target=\"_blank\">Traitor to His Class</a></br>Roger Daniels - <a href=\"https://www.amazon.com/Franklin-D-Roosevelt-Road-1882-1939/dp/0252039513\" target=\"_blank\">Franklin D. Roosevelt: Road to the New Deal</a></br>Blanche Wiesen Cook - <a href=\"https://www.goodreads.com/series/128411-eleanor-roosevelt\" target=\"_blank\">Eleanor Roosevelt trilogy</a><h4>Hoover</h4>Kenneth Whyte - <a href=\"https://www.amazon.com/Hoover-Extraordinary-Life-Times/dp/0307597962\" target=\"_blank\">Hoover: An Extraordinary Life in Extraordinary Times</a></br>Glen Jeansonne - <a href=\"https://www.amazon.com/Life-Herbert-Hoover-Fighting-1928-1933/dp/1137346736\" target=\"_blank\">The Life of Herbert Hoover: Fighting Quaker 1928-1933</a><h4>Great Depression</h4></h4>Timothy Egan - <a href=\"https://www.harpercollins.com/products/the-worst-hard-time-timothy-egan?variant=39936443088930\" target=\"_blank\">The Worst Hard Time</a></br>David M. Kennedy - <a href=\"https://www.amazon.com/Freedom-Fear-American-Depression-1929-1945/dp/0195144031\" target=\"_blank\">Freedom From Fear</a>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://thecampaigntrail.net/static/images/1932/sr3saf2.png",
            "creator": "CTA",
            "display_year": "1932"
        }
    }
];

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 11000,
        "fields": {
            "first_name": "Franklin D.",
            "last_name": "Roosevelt",
            "election": 23,
            "party": "Democrat",
            "state": "New York",
            "priority": 1,
            "description": "<p>Franklin Roosevelt enters the 1940 campaign as the two term incumbent, and already one of the most consequential Presidents in American history. During his first 4 years in office, Roosevelt passed an expansive list of social and economic programs, giving him great popularity across the nation, and allowing his historic reelection victory in 1936.\n</p><p>But with the political headwinds of his second term -- popular opposition to his court packing scheme, attempts to purge his own party in 1938, and recession -- along with the outbreak of war in Europe, have put it in serious doubt that Roosevelt can become the first President in history to win a third term.\n</p>",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/Roosevelt-1940.jpeg",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1940 election.</h3><p>The two-term tradition is broken, and you have four more years. Don't celebrate too much, however. The debate over how far to go in aiding Britain is far from settled, and the draft is already proving controversial. Domestically, the tensions between organized labor and the southern wing of your party are only going to get worse. Good luck!</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 1940 election.</h3><p>It seems the controversies of court packing, the recession of '37, and your attempted purge of conservative Democrats all came home to roost. Regardless, you leave office with a record of domestic achievement that will be debated for generations. Willkie has promised not to dismantle the New Deal, but he will be under enormous pressure from his own party to do exactly that.</p>",
            "no_electoral_majority_message": "<h3>Wow! It's headed to Congress!</h3><p>The Electoral College has failed to produce a winner. The contest goes to the House, where the southern Democrats will likely decide things. They are still furious about the purge attempt in '38, and they are not inclined to do you any favors. Good luck!</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 11001,
        "fields": {
            "first_name": "Wendell ",
            "last_name": "Willkie",
            "election": 23,
            "party": "Republican",
            "state": "New York",
            "priority": 2,
            "description": "<p>Wendell Willkie, a businessman, has shocked the political establishment by successfully leaving the Republican National Convention as his party’s nominee -- despite only having joined it less than half a year ago. He is a hardline internationalist and liberal who secured the nomination with major media support, often putting him at odds with Republican leadership, who believe he shares more with Roosevelt politically than he does with them. </p><p>Faced with the tough task of challenging an incumbent President, Willkie must unite the Republican Party’s conservative and liberal wings, while pressing Roosevelt on the third term issue if he is to win this election. \n</p>",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/Wilkie-1940.jpeg",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1940 election.</h3><p>Congratulations! You have defeated Franklin Roosevelt and ended the third term before it started. Nobody saw this coming when you walked into the Republican convention four months ago. Your first order of business will be the crisis in Europe. Churchill is desperate for American aid, and Congress will be watching closely to see how far you go. The New Deal programs are likely here to stay in some form, whatever congressional Republicans might prefer. Good luck!\n</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 1940 election.</h3><p>Ultimately, the power of incumbency and the war scare in Europe were just a little too much to overcome. You ran a strong campaign for a man with no political experience, and you've established yourself as a figure of real national prominence. What will you do now?  You could run for senate, complete your take-over of the Republican party, or simply promote your ideals as a private citizen. Good luck!</p>",
            "no_electoral_majority_message": "<h3>Wow! It's headed to Congress!</h3><p>No candidate has won a majority in the Electoral College, and the contest moves to the House of Representatives. The southern Democrats hold the balance of power, and they have grievances with Roosevelt going back to the court packing fight and the '38 purge. Whether they are willing to hand the presidency to a Republican to settle those scores remains to be seen. Good luck!</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 11002,
        "fields": {
            "first_name": "Norman",
            "last_name": "Thomas",
            "election": 23,
            "party": "Socialist",
            "state": "New York",
            "priority": 3,
            "description": "'",
            "color_hex": "#00c100",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 11003,
        "fields": {
            "first_name": "Roger ",
            "last_name": "Babson/Others",
            "election": 23,
            "party": "Prohibition",
            "state": "Massachusetts",
            "priority": 4,
            "description": "'",
            "color_hex": "#ffff00",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 11005,
        "fields": {
            "first_name": "Henry A. ",
            "last_name": "Wallace",
            "election": 23,
            "party": "Democrat",
            "state": "Iowa",
            "priority": 5,
            "description": "'",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/Wallace-1940.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Henry Wallace is the current Secretary of Agriculture and one of the chief architects of the New Deal's agricultural programs, winning loyalty from farmers across the Midwest and South through the Agricultural Adjustment Act. His home state of Iowa and neighboring farm states could be meaningfully shored up by his presence on the ticket.</p><p>Wallace has little political base beyond his bureaucratic accomplishments, and conservatives within the party find him too liberal for comfort -- though he is unlikely to cost Roosevelt any states he would otherwise carry.\n</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 11004,
        "fields": {
            "first_name": "William B.",
            "last_name": "Bankhead",
            "election": 23,
            "party": "Democrat",
            "state": "Alabama",
            "priority": 6,
            "description": "'",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/Bankhead-1940.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>William Bankhead is the powerful Speaker of the House and one of the most respected figures in the Democratic Party. His selection would soothe Southern conservatives grown restless under Roosevelt's second term, shoring up the Solid South at a moment when the New Deal has strained those loyalties. </p><p>However, Bankhead is in poor health, and his association with the party's conservative wing may dampen enthusiasm among the labor and progressive voters Roosevelt will need to turn out in large numbers to win an unprecedented third term.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 11008,
        "fields": {
            "first_name": "Paul V.",
            "last_name": "McNutt",
            "election": 23,
            "party": "Democrat",
            "state": "Indiana",
            "priority": 7,
            "description": "'",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/McNutt-1940.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Paul McNutt is the former Governor of Indiana and current High Commissioner to the Philippines. A serious presidential contender in his own right, his loyalty to the ticket is something of an open question. He is handsome, charismatic, and broadly popular, and Indiana would be a meaningful pickup. However, he is closely associated with the interventionist American Legion and has attracted some criticism for what opponents describe as an authoritarian governing style as Indiana's governor.</p><p>His support for social security expansion has made him popular with labor, but he has never built a strong ideological identity that would excite any particular wing of the party.\n</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 11006,
        "fields": {
            "first_name": "Jesse H.",
            "last_name": "Jones",
            "election": 23,
            "party": "Democrat",
            "state": "Texas",
            "priority": 7,
            "description": "'",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/Jones-1940.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Jesse Jones is the powerful overseer of the Reconstruction Finance Corporation, a Texas businessman who has won the confidence of both Wall Street and Main Street -- a rare feat in the Roosevelt years. His selection would reassure conservatives grown wary of the New Deal, and Texas is a state Roosevelt will want firmly in his column.</p><p>Jones has frequently clashed with the administration's more liberal impulses, and his selection would be read by labor and progressives as a signal that Roosevelt is tacking right. He is also more of a boardroom figure than a campaigner, and it is not clear he has the political instincts or the appetite for the rough and tumble of a national campaign.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 11009,
        "fields": {
            "first_name": "Charles L.",
            "last_name": "McNary",
            "election": 23,
            "party": "Republican",
            "state": "Oregon",
            "priority": 9,
            "description": "'",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/McNary-1940.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Charles McNary is the Senate Minority Leader from Oregon and the natural choice for a party looking to balance its ticket. Two decades in the Senate have made him a well-regarded institutionalist on both sides of the aisle, and his long advocacy for farm relief gives him appeal in the rural West, a useful counterweight to a Wall Street utility executive with no prior political experience.</p><p>However, McNary has been a consistent supporter of the public power projects that Willkie built his career fighting against, creating an awkward ideological tension at the top of the ticket. He is also in declining health, and brings little excitement to a party already gambling heavily on the unconventional Willkie as its standard bearer.\n</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1010,
        "fields": {
            "first_name": "Arthur",
            "last_name": "Vandenberg",
            "election": 23,
            "party": "Republican",
            "state": "Michigan",
            "priority": 10,
            "description": "'",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/Vandenberg-1940.jpeg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Arthur Vandenberg is the senior Senator from Michigan and one of the party's most respected figures, a serious nomination contender whose selection would help heal a convention that steamrolled the party establishment. His expertise on foreign affairs would provide institutional credibility to a ticket headed by a political newcomer.</p><p>However, Vandenberg is a committed isolationist at a moment when Willkie has broken sharply from the party mainstream by openly sympathizing with Britain. His cool relationship with Willkie and thwarted presidential ambitions may also make him a reluctant partner on the trail.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1011,
        "fields": {
            "first_name": "John W. ",
            "last_name": "Bricker",
            "election": 23,
            "party": "Republican",
            "state": "Ohio",
            "priority": 11,
            "description": "'",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/Bricker-1940.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>John Bricker is the Governor of Ohio and a stalwart of the party's conservative, isolationist wing. His selection would reassure Republicans uncomfortable with Willkie's interventionism and recent conversion from the Democrats, and his solid midwestern conservatism provides a sharp contrast to Willkie's freewheeling Wall Street persona. \n</p><p>However, the very qualities that make him appealing to the party base are liabilities in a general election. His hard isolationism will look increasingly untenable as Europe's crisis deepens, and his conventional party regularity does little to reinforce Willkie's argument that he represents something fresh in American politics.\n</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1012,
        "fields": {
            "first_name": "Raymond E.",
            "last_name": "Baldwin",
            "election": 23,
            "party": "Republican",
            "state": "Connecticut",
            "priority": 12,
            "description": "'",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/Baldwin-1940.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Raymond Baldwin is the recently elected Governor of Connecticut, a liberal internationalist and one of Willkie's most prominent convention backers -- indeed his own preferred choice for the vice presidency. His progressive Yankee Republicanism is well suited to appealing to the urban voters Willkie will need to peel away from Roosevelt. </p><p>He is, however, a relatively obscure figure nationally, and brings little institutional heft to a ticket that might benefit from a running mate who can reassure voters there are steady hands somewhere on board.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1014,
        "fields": {
            "first_name": "Maynard C. ",
            "last_name": "Krueger",
            "election": 23,
            "party": "Socialist",
            "state": "Illinois",
            "priority": 14,
            "description": "'",
            "color_hex": "#ff0080",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1015,
        "fields": {
            "first_name": "Edgar ",
            "last_name": "Moorman",
            "election": 23,
            "party": "Prohibition",
            "state": "Illinois",
            "priority": 15,
            "description": "'",
            "color_hex": "#8080ff",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 900,
        "fields": {
            "first_name": "Bill",
            "last_name": "Clinton",
            "election": 22,
            "party": "Democrat",
            "state": "Arkansas",
            "priority": 1,
            "description": "<p>Left for dead politically, President Bill Clinton has a tough road ahead to re-election. He’s dealt with foreign policy crises, unpopular budgets, and a growing set of scandals. But with an intractable Republican Congress led by firebrand Newt Gingrich, the President’s best bet to win a second term may be painting his opponents as obstructionists halting the nation’s progress.</p>\n\n<p>But Clinton has problems to his left as well, with the death of his ambitious health care plan and a planned welfare reform which would delight traditional conservatives, but anger progressives and minorities. It will be a difficult balancing act to placate alienated moderates while maintaining his popularity within the Democratic Party.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/clinton-1996.jpeg",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1996 election.</h3><p>The pollsters will say this was always expected, but victory feels just as sweet. The one unfortunate note is your failure to cross the 50% line, meaning Republicans have retained their control of Congress, and the country will effectively be under minority rule for eight years. The road ahead is unclear, with Medicare, Social Security, and education all remaining top issues, but perhaps you can work out a deal with Gingrich and leave the country in good hands with your successor in four years.</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 1996 election.</h3><p>Defeat is a bitter pill to swallow after the Republican Revolution of 1994, Gingrich's antics, and the seemingly endless wave of scandals that bogged down your presidency. At the very least, it seems the country is in trusted hands for the next four or eight years with Bob Dole. Perhaps he'll make progress on immigration, trade deals, and welfare where you couldn't? Unfortunately, it seems this is the end of the road on your turbulent political career. Maybe the Democrats will nominate Hillary next time?</p>",
            "no_electoral_majority_message": "<h3>Wow! Nobody won the 1996 election.</h3><p>With Ross Perot's declining popularity, nobody saw this coming. As the House prepares to convene to select the next President, all eyes are on the billionaire Texan. No matter what, he's going to be wheeling-and-dealing every member of Congress to gain that extra inch. With the House in the iron grip of Newt Gingrich, your chances of pulling out a victory here are slim, but when has that stopped you before?</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 901,
        "fields": {
            "first_name": "Bob",
            "last_name": "Dole",
            "election": 22,
            "party": "Republican",
            "state": "Kansas",
            "priority": 2,
            "description": "<p>For years, Bob Dole has been talked about as a presidential candidate. Finally gaining the nomination this year, the Senate mainstay has a difficult task in front of him. With his party romping to a landslide in the 1994 midterms, Dole, along with the wily Newt Gingrich, now face the impossible job of governing rather than remaining a perpetual opposition party. Much of Dole’s chances this year rest on whether Congress can deliver for the American people.</p>\n\n<p>It will remain a Herculean task to keep the Republican Party intact through the divisive primaries in order to stand a chance of unseating the incumbent President. But with his wartime heroism and decades in office, Dole can make a convincing case that he’s a more reliable figure than Clinton, who remains dogged by ethics and personal scandals, even though Dole’s age remains a top issue for voters.</p>",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/dole-1996.jpeg",
            "electoral_victory_message": "<h3>Congratulations! You won the 1996 election.</h3><p>It was a bitter fight to the very end, but you did it. After a lifetime of public service, you will become the oldest President to start a first term in American history. Of course, this comes with plenty of implications for 2000 and the future of the Republican Party. Will it follow in Newt Gingrich's radical direction? Or will your own administration prove such a success that everyone will race to take a page out of your book?<br><br>Either way, it seems the country was sick after just four years of Bill Clinton. Maybe it was his overreach with his healthcare reform, or his actions during the shutdown, or maybe just enough scandals to finally break through? For now, you'll leave those questions to the prognosticators. You've got plenty to prepare for before January 20th, 1997.</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the 1996 election.</h3><p>This is a disappointing blow after you started with such a wide lead. During the final weeks, as Clinton's scandals mounted, many thought you could pull it off, but it seems it just wasn't in the cards this year. The recriminations within the party will likely spare you most of the blame, but still, even with Gingrich's antics and the baggage of the religious right, for a moment, you thought you could pull it off.<br><br>As Clinton prepares for a second term, he'll no doubt try to find a way to lower the budget deficit and turn the temperature down on the chaos of the past four years. Whether he'll be successful in doing that is an open question, but for the first time in decades, you'll have almost no role to play in it. With your advanced age, another run in 2000 is unthinkable. But maybe Elizabeth could give it a shot?</p>",
            "no_electoral_majority_message": "<h3>Wow! Nobody won the 1996 election.</h3><p>This is quite the shock after such a bitter campaign. Many of your fellow Republicans will blame Perot for playing spoiler, but it's clear the onus was on you to win a majority. Without that, the House of Representatives will convene to decide the winner.<br><br>Given Congress' Republican control, it's a near-certainty that you'll win the presidency via a contingent election. But don't expect any smooth sailing. Liberals will be furious at your victory via a technicality, the sixth Republican win in the past eight presidential elections. It'll take a lot to prove your basic legitimacy in office, let alone settling the difficult issues you'll face with the economy and world affairs.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 902,
        "fields": {
            "first_name": "Ross",
            "last_name": "Perot",
            "election": 22,
            "party": "Reform",
            "state": "Texas",
            "priority": 3,
            "description": "<p>With his stunning entry on to the American political scene in 1992, Texas billionaire Ross Perot now has his work cut out for him. By blowing past the threshold to approve federal matching funds, Perot’s newly christened Reform Party has an infusion of cash to run a strong presidential campaign in 1996. The only problem is that they don’t have a candidate.</p><p>After getting turned down by Bill Bradley and Colin Powell, Perot gave up the game of shopping around for another man, and accepted his role as the face of America’s largest third party in decades. But outside Reform’s diehards, Perot finds his standing from four years ago rapidly dissipating. With his unpopular stances on NAFTA and a growing reputation as a perennial candidate, Perot will not only have to match his previous performance to save face, he’s got to keep the dream of a third party alive.\n",
            "color_hex": "#800080",
            "secondary_color_hex": "#f8c0ff",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/perot-1996.jpeg",
            "electoral_victory_message": "<h3>What?! You won the 1996 election?</h3><p>Nobody's sure how you did it. After your precipitous decline from your heights of the Summer of '92, this has to be the greatest political upset in history.<br><br>With the markets crashing in the wake of your victory and Washington reeling, it may be best to announce a coalition government to ease concerns. Or just be your usual self and watch what happens? Either way, you have a mountain of problems ahead of you, and no easy answers. It's far harder to govern than it is to be a perpetual change candidate.</p>",
            "electoral_loss_message": "<h3>Oh no! You didn't even get 5% of the vote.</h3><p>Even the grimmest prognostications didn't see this one coming. It was taken as a given that you'd cross the threshold to secure the necessary federal matching funds for 2000—albeit half of what Democrats and Republicans receive—but it seems that just wasn't to be.<br><br>The reckoning will come swift, with Lamm likely receiving his fair share of the blame for stirring up discontent within the Reform movement, but by this point it's all useless. It seems you're destined to go down in history as a fluke candidate who tapped into something real in 1992 but lost it almost as quickly. Maybe you can go back to the private sector?</p>",
            "no_electoral_majority_message": "<h3>Wow! Nobody won the 1996 election?</h3><p>This is a stunning result. It seems Clinton had such a divisive first term, the country couldn't even settle on one candidate to elect!<br><br>With the House of Representatives convening ahead of a contingent election, all eyes are on Dole and Clinton, not you. Sure, partisans blame you for being a 'spoiler,' but come on, everyone knows you weren't relevant enough for that. Right?</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 903,
        "fields": {
            "first_name": "Ralph",
            "last_name": "Nader/Others",
            "election": 22,
            "party": "Green",
            "state": "Connecticut",
            "priority": 4,
            "description": "'",
            "color_hex": "#00C100",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 904,
        "fields": {
            "first_name": "Al",
            "last_name": "Gore",
            "election": 22,
            "party": "Democrat",
            "state": "Tennessee",
            "priority": 5,
            "description": "'",
            "color_hex": "#0080c0",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/gore-1996.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Al Gore is the ultimate company man. Serving four thankless years as second fiddle to President Bill Clinton, all expect the former Tennessee Senator to be biding his time until 2000, keeping a low profile for now. But this year, Gore is angling for an elevated status as not just Vice President, but an almost co-President. While he eschews all speculation of future campaigns, Gore is clearly hoping that his strength in the South and Baby Boomer youth will come in handy against an aging Dole, and win him some favor within the party.</p>\n\n<p>On a personal note, Gore has served his duties as Vice President with little fuss or bad press, despite his long-rumored bad blood with the First Lady. Hillary will no doubt be a valuable asset for the President as the Clinton campaign heats up, so Gore’s presence may complicate matters.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 905,
        "fields": {
            "first_name": "Jack",
            "last_name": "Kemp",
            "election": 22,
            "party": "Republican",
            "state": "New York",
            "priority": 6,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/kemp-1996.jpeg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>After New York Congressman Jack Kemp’s announcement last year that he would not seek the presidency, the seas parted for Dole’s candidacy. The two have been on opposite sides of the Republican Party’s ideological divide over budgeting—Dole prioritizes shrinking the deficit over cutting taxes, while Kemp is a staunch free market idealist who emphasizes cutting taxes above all else.</p>\n\n<p>While beloved by the GOP’s conservative faithful—he was Pat Buchanan’s preferred candidate in 1988—Kemp is somewhat at odds with the increasingly rightward drift of the party on social issues. Kemp has criticized the Republican Congress’ welfare plan, supported Affirmative Action, and has sought to expand the party base to the poor and minorities. All of that makes Kemp a highly risky pick, and that’s before even getting to the long-running feud between him and Dole.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 908,
        "fields": {
            "first_name": "John",
            "last_name": "McCain",
            "election": 22,
            "party": "Republican",
            "state": "Arizona",
            "priority": 7,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/mccain-1996.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Arizona Senator John McCain seems to be a highly attractive candidate for the Vice Presidency. A Vietnam War hero who spent years inside the infamous “Hanoi Hilton,” McCain comes from Navy pedigree, and has taken aggressive stances on foreign policy issues during his time on the Armed Services Committee.</p>\n\n<p>But that’s where the positives end. McCain was a member of the infamous “Keating Five,” raising hackles of corruption, and which would no doubt be resurfaced by Clinton’s ad men, to say nothing of Perot’s populist grandstanding against “special interests.” His awkward closeness to President Clinton on the issue of Vietnam normalization would also need an explanation. So would McCain’s “maverick” streak of independence, which often pits him against his own party, on issues ranging from pork barrel projects to Affirmative Action, and often against Bob Dole.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 906,
        "fields": {
            "first_name": "Carroll",
            "last_name": "Campbell",
            "election": 22,
            "party": "Republican",
            "state": "South Carolina",
            "priority": 7,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/campbell-1996.jpeg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>South Carolina Governor Carroll Campbell has been in the running for Dole’s Vice President since day one, making it known that he’s happy to play ball on just about every issue, with one glaring exception: abortion. Campbell is loath to cross the GOP’s vocal pro-life faction, and his record as Governor has endeared him to that all-important wing of the party.</p>\n\n<p>Outside of Moral Majority circles, Campbell is a bit of an unknown, but the Clinton campaign would be certain to pillory him as just another right-winger closing off the party to minorities, the poor, and moderates. But if Dole seeks to win the south, it’ll take some doubling down on his own conservative credentials. Campbell is also well-versed in the rough-and-tumble of politics, having played an important role on both of George Bush’s presidential campaigns.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 907,
        "fields": {
            "first_name": "Bill",
            "last_name": "Weld",
            "election": 22,
            "party": "Republican",
            "state": "Massachusetts",
            "priority": 8,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/weld-1996.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Massachusetts Governor Bill Weld has been on the shortlist of his party’s “rising stars” for what feels like a lifetime. Running for state Attorney General when he was just 33, and already had experience as a junior counsel on the Nixon impeachment inquiry, Weld quickly rose through the ranks and earned plaudits from Republican Party stalwarts at every step along the way.</p>\n\n<p>That all has the potential to come to a screeching halt, as Weld stares down the barrel of an increasingly hopeless run for the Senate, having earlier sworn off running for Vice President. Weld is now having second thoughts, marketing himself to Dole’s staff as a play for the political center, with his moderate record as Governor of the nation’s bluest state opening up the liberal Northeast to the GOP. But Weld would be an incredibly audacious pick no matter what, and would certainly rile the already unsatisfied right-wing.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 909,
        "fields": {
            "first_name": "Pat",
            "last_name": "Choate",
            "election": 22,
            "party": "Reform",
            "state": "Oklahoma",
            "priority": 9,
            "description": "'",
            "color_hex": "#800080",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/choate-1996.jpeg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Pat Choate is an economist with a PhD from the University of Oklahoma. As a staunch protectionist and an ally of Perot’s during the fight to oppose NAFTA, Choate gained notice as a frequent guest on talk radio to promote Perot’s candidacy, along with his own books, chiefly on foreign lobbyists and imminent fiscal armageddon.</p>\n\n<p>Choate’s selection would be a clear signal that Perot’s star power from four years ago is fast fading. A political novice, and a relative unknown outside the District of Columbia, the press would certainly delight in Perot’s failure to gain a major political figure’s endorsement, like David Boren or Linda Smith.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 910,
        "fields": {
            "first_name": "Richard",
            "last_name": "Lamm",
            "election": 22,
            "party": "Reform",
            "state": "Colorado",
            "priority": 10,
            "description": "'",
            "color_hex": "#800080",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/lamm-1996.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>The highly controversial Colorado Governor Dick Lamm was once thought to be a shoe-in for the top of the Reform ticket in ‘96. On paper a former Democrat, Lamm’s idiosyncratic political beliefs during his time in office garnered him the nickname of ‘Governor Gloom.’ He took that label one step further in a shocking bid for the Reform Party nomination this year, in which he fashioned a platform calling for the privatization of Social Security and abolishing veteran’s pensions.</p>\n\n<p>Such a set of politically poisonous stances would make Lamm anathema to every voter outside of Perot’s most fervent supporters. But if the Texan wants to get this show on the road and paper over any internal divisions within the Reform Party ahead of the campaign, there’s an argument that Lamm may be the right choice.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 911,
        "fields": {
            "first_name": "Lowell",
            "last_name": "Weicker",
            "election": 22,
            "party": "Independent",
            "state": "Connecticut",
            "priority": 11,
            "description": "'",
            "color_hex": "#c0c0c0",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/weicker-1996.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Lowell Weicker, the disaffected centrist and longtime Connecticut Republican, would make an intriguing choice for Vice President. His bipartisan cred on Capitol Hill could go a long way towards gaining back whatever’s left of Perot’s respectability from 1992. But Weicker comes with his fair share of risks too.</p>\n\n<p>With an enormous ego, it’s questionable whether Weicker would ever subordinate himself as a number two, and would likely demand enormous concessions from Perot, amounting to essentially a “co-presidency.” Additionally, Weicker’s support for Lamm in the Reform Party’s nominating contest and his own considerations of running would complicate the picture, making Perot’s tightrope walk that much harder. Not to mention that Weicker burned whatever support he had from mainstream Republicans a longtime ago.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 912,
        "fields": {
            "first_name": "Marcy",
            "last_name": "Kaptur",
            "election": 22,
            "party": "Democrat",
            "state": "Ohio",
            "priority": 12,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/kaptur-1996.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>On paper, Ohio Representative Marcy Kaptur would make a fantastic choice for Vice President. With over a decade of fending off strong challenges from Republicans in her own district, Kaptur has a solid electoral record. Her staunch opposition to her own President’s NAFTA and GATT agreements would only sweeten the deal.</p>\n\n<p>But the seven-term Congresswoman would not settle for anything less than unconditional surrender. As her terms for agreeing to join what is an all-but doomed third party bid, which would crater her standing within the Democratic Party, Kaptur would demand full rights to craft the Reform Party’s platform, zero commitment to actually campaign for Perot, and a guarantee that her liberal stances on hot-button issues like abortion would become the party line.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 915,
        "fields": {
            "first_name": "Winona",
            "last_name": "LaDuke",
            "election": 22,
            "party": "Green",
            "state": "Wisconsin",
            "priority": 15,
            "description": "'",
            "color_hex": "#00C100",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 800,
        "fields": {
            "first_name": "Richard",
            "last_name": "Nixon",
            "election": 19,
            "party": "Republican",
            "state": "California",
            "priority": 1,
            "description": "<p>Richard Nixon enters the 1972 campaign as the incumbent, after winning the presidency in the chaotic 1968 election. He has governed as a moderate Republican, visiting China and taking a liberal stance on some economic issues.</p><p>But Nixon still faces the divisive issues that plagued Johnson four years ago, with his positions on the Vietnam War and crime activating the Democrats' liberal base. Can he make the case that he's the true peace candidate who can finally move the nation beyond the difficult years of the 1960s?\n</p>",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/nixon-1972.jpeg",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1972 election.</h3><p>The press will say this was always expected, but don't let them get you down. The campaign was hard-fought, and you gave it your all.</p><p>As long as you keep an eye on this Watergate business and keep the economy humming along, your successor should be able to make an argument for four more years in 1976.</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the 1972 election.</h3><p>This is the result nobody saw coming. Whether it was the press' fixation on Watergate, Democratic dirty tricks from the Kennedys, or just an economy slowing down, this is a painful result to swallow.</p><p>McGovern will have his hands full these next four years, and it seems a long time in public office for you has come to an end. Maybe you can write your memoirs in Key Biscayne and settle into a quiet retirement.</p>",
            "no_electoral_majority_message": "<h3>Nobody won the 1972 election?</h3><p>This comes as a shock to everyone. Whether it was the South's dirty tricks or your own strategy of exploiting the country's divisions, it seems nobody knows who the next President will be.</p><p>But after Congress has been a thorn in your side these last four years, you fear your time in public service is up. Perhaps you can move back to California with Pat and the girls and enjoy a quiet retirement.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 801,
        "fields": {
            "first_name": "George",
            "last_name": "McGovern",
            "election": 19,
            "party": "Democrat",
            "state": "South Dakota",
            "priority": 1,
            "description": "<p>George McGovern has served in the Senate for nine years and ran a brief campaign in 1968 after the death of Bobby Kennedy. A liberal Democrat, McGovern is known for his dovish stance on Vietnam and some controversial economic proposals. He enters the race at a strong disadvantage.</p><p>After a divisive primary against Hubert Humphrey and George Wallace, McGovern needs to really shake up the race if he is to have any chance to win. Can he make the case that he's the right man to heal the bitter divisions of the Nixon years?\n</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/mcgovern-1972.jpeg",
            "electoral_victory_message": "<h3>Wow! You have won the 1972 election!</h3><p>Even your staunchest supporters can hardly believe this one. Nobody quite knows how you did it. Was it populist backlash over rising inflation? Nixon's own lingering trust problem? Or the seemingly endless war in Vietnam? Only one thing's for certain, and that's that you better get ready to move into the White House this January.</p><p>As President, you'll have to disentangle America from Southeast Asia, but perhaps more importantly, revive the floundering economy. If you manage to do both of those without triggering any further crises, you might be in a good position for re-election in 1976. But that's easier said than done.</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the 1972 election.</h3><p>This was always the likeliest outcome, but it still stings. It seems your incredible organizational skills and passionate base from the Democratic primaries couldn't be replicated against Dick Nixon. The recriminations from inside the party will be swift, and Democrats will almost certainly nominate a more mainstream candidate against Agnew or Connally in 1976.</p><p>As for you, your presidential aspirations are likely done, barring any unforseen crisis. In the meantime, you can still return to your Senate with your head held high. That seat is probably yours as long as you want it.</p>",
            "no_electoral_majority_message": "<h3>Nobody won the 1972 election?</h3><p>This comes as a shock to everyone. As the Democratic-controlled Congress scrambles to elect the next President via a contingent election, all eyes are on you. It's unlikely the crucial Southern bloc of the Democratic Party will ever elevate you to the White House, but who knows, maybe you can work out some kind of deal? Stranger things have happened.</p><p>But for now, you've got no time to rest. Nixon is sure to throw every last dirty trick in the book at you from now until January. So be prepared, and good luck! You may just emerge from this as President of the United States.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 802,
        "fields": {
            "first_name": "John",
            "last_name": "Schmitz",
            "election": 19,
            "party": "American Independent Party",
            "state": "California",
            "priority": 1,
            "description": "",
            "color_hex": "#FFFF00",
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
        "pk": 803,
        "fields": {
            "first_name": "Benjamin",
            "last_name": "Spock/Others",
            "election": 19,
            "party": "Independent",
            "state": "California",
            "priority": 1,
            "description": "",
            "color_hex": "#00C100",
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
        "pk": 805,
        "fields": {
            "first_name": "Spiro",
            "last_name": "Agnew",
            "election": 19,
            "party": "Republican",
            "state": "Maryland",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/agnew-1972.jpeg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Spiro Agnew is the current Vice President of the United States and former governor of Maryland. With his hardline rhetoric and theatrical antics arguably costing the Republicans valuable seats in the 1970 midterms, Nixon has a choice to make.</p><p>Every vote counts, even in a landslide year. Keeping Agnew on the ticket would please conservatives, but if the election gets close, there may be no room for his big mouth. Is the tradeoff worth it?</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 806,
        "fields": {
            "first_name": "John",
            "last_name": "Connally",
            "election": 19,
            "party": "Democrat",
            "state": "Texas",
            "priority": 1,
            "description": "",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/connally-1972.jpeg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>John Connally is the Secretary of the Treasury and the former Governor of Texas. His work during the Bretton Woods fiscal crisis made him a household name. As the Democrat closest to the President, there are few spokesmen who would serve Nixon better than Connally.</p><p>But the moderate Democrats repelled by McGovern's radical campaign may equal the staunch conservatives infuriated by Nixon rejecting Agnew for a Democrat. Is such a risky gamble worth it when Nixon enjoys a wide lead in every poll?</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 807,
        "fields": {
            "first_name": "Rogers",
            "last_name": "Morton",
            "election": 19,
            "party": "Republican",
            "state": "Maryland",
            "priority": 1,
            "description": "",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/morton-1972.jpeg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Rogers Morton is Secretary of the Interior and former chair of the Republican National Committee. Serving as a Congressman from Maryland for eight years, and with his father's political roots in Kentucky, Morton could be an asset for the President in the border states. His strong party connections can also only benefit Nixon.</p><p>But as a staunch liberal Republican who endorsed Rockefeller in 1968, Morton would be anathema to the right-wing. Is it worth dropping Agnew for an unknown quantity?</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 808,
        "fields": {
            "first_name": "Ronald",
            "last_name": "Reagan",
            "election": 19,
            "party": "Republican",
            "state": "California",
            "priority": 1,
            "description": "",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/reagan-1972.jpeg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Ronald Reagan is the Governor of California and a conservative darling. With his background in Hollywood, Reagan would surely provide some much-needed charisma for the Nixon campaign. He's also got proven experience after winning re-election in 1970 following a tumultuous first term.</p><p>But choosing Reagan may narrow Nixon's support. It seems unnecessary to alienate moderates and liberal Republicans in a year when the polls show the President gaining so many. But who cared about Agnew anyway?</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 809,
        "fields": {
            "first_name": "Thomas",
            "last_name": "Eagleton",
            "election": 19,
            "party": "Democrat",
            "state": "Missouri",
            "priority": 1,
            "description": "",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/eagleton-1972.jpeg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Thomas Eagleton is the four-year incumbent Senator from Missouri. He wasn't initially considered a candidate for running mate, but his status as a moderate Catholic with union ties makes him an appealing suggestion. His known support for the Humphrey campaign is expected to help mend intra-party divides, and he is one of the few Democrats who is willing and eager to appear with McGovern on the ticket.</p><p>Young, Catholic, and a party boss favorite, Eagleton appears to be an ideal choice to bring the party together after the McGovern takeover, but little is known about his private life.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 810,
        "fields": {
            "first_name": "Kevin",
            "last_name": "White",
            "election": 19,
            "party": "Democrat",
            "state": "Massachusetts",
            "priority": 1,
            "description": "",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/white-1972.jpeg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Kevin White has been the mayor of Boston since 1968. In a turbulent time for mayors across the country, he was one of the few to defuse the post-King assassination tensions without widespread rioting. He has proven himself as a liberal electoral force in his own right by dispatching ardent anti-busing opposition in both of his campaigns.</p>\n\n<p>White has been a shortlisted running mate for some time, and would deliver inroads with the Catholic and union votes that your campaign is struggling with. One major opponent to his candidacy is Ted Kennedy, who considers him a rival and is fervently against his selection.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 811,
        "fields": {
            "first_name": "Abe",
            "last_name": "Ribicoff",
            "election": 19,
            "party": "Democrat",
            "state": "Connecticut",
            "priority": 1,
            "description": "",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/ribicoff-1972.jpeg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Abe Ribicoff is the Senator from Connecticut and a close friend of the Kennedys, but he is best known for his on-stage denunciation of Mayor Richard Daley's police tactics during the disastrous Chicago convention in 1968. As a longtime opponent of the Vietnam War and a well-established liberal ally of yours, he brings experience and gravitas to the ticket and would be the first Jewish Vice President.</p><p>Ribicoff is a top choice for the position, but his disinterest in higher office and the recent passing of his wife has made him unwilling to sign on without a guarantee that little campaigning will be expected from him. Additionally, he would be no help with the Catholic vote, and party leaders like Mayor Daley would be displeased.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 812,
        "fields": {
            "first_name": "Pat",
            "last_name": "Lucey",
            "election": 19,
            "party": "Democrat",
            "state": "Wisconsin",
            "priority": 1,
            "description": "",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/lucey-1972.jpeg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Patrick Lucey is the serving Governor of Wisconsin and has overseen the transformation of the state from a Republican stronghold into a political battleground. He is considered a liberal Democrat on policy, and is an inoffensive option who will neither excite nor disappoint many in the party.</p><p>Lucey is little-known nationally but has proven himself as an effective operator in his home state. He is a Catholic and should help earn their support, but your advisors are concerned that he isn't enough of a home-run swing to change the nature of the campaign.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 700,
        "fields": {
            "first_name": "Dwight D.",
            "last_name": "Eisenhower",
            "election": 18,
            "party": "Republican",
            "state": "Pennsylvania",
            "priority": 1,
            "description": "<p>Dwight Eisenhower is a war hero and the incumbent President. His time in office has been defined by domestic tranquility and reducing the threat of another World War. At home, he has pursued middle-of-the-road answers to the problems of the day, scaling back the New Deal in select industries while making use of government authority in others, to the dismay of some in his party.<br><br>Observers believe the election is Eisenhower's to take on a silver platter, although with the President's advanced age and general absence from the public eye, it could prove more complicated than it seems.</p>",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/eisenhower-1956.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1956 Presidential Election.</h3><p>While it was a foregone conclusion, it was nevertheless fairly earned. You'll return to the White House for another four years, hopefully with a Congress willing to enact your agenda. You are ineligible to run again in 1960, to the delight of the Democrats. Will Richard Nixon finally have his chance to win the White House? Or will one of your preferred candidates pull the rug on him? Either way, the Democrats have been sent to undergo a soul-searching once more, with speculation running high that Senator Kennedy may make a go for it next time around.</p>",
            "electoral_loss_message": "<h3>Sorry. You have lost the 1956 Presidential Election.</h3><p>This is quite the embarrassment for you and your allies. Maybe this was inevitable given your advanced age and declining health, or perhaps the public just didn't trust your judgment this time around. Either way, you'll still be leaving office as a national hero, fondly remembered for your service in World War 2. Where your party goes after your loss is a mystery. They never truly had your back, and with your reputation ruptured from this loss, it seems likely party conservatives will be behind the wheel in 1960 with a man like Bill Knowland.</p>",
            "no_electoral_majority_message": "<h3>No candidate captured an Electoral College majority.</h3><p>This is quite a confusing outcome, truly; no one knows who will benefit most from this decision. Democrats hold slim majorities in both chambers, and it's not out of the question that a deal could be cracked to elevate you and your running mate in return for some political favors. The biggest heartbreak from this result comes from the northern liberals, who came so close to a victory yet so far.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 701,
        "fields": {
            "first_name": "Adlai",
            "last_name": "Stevenson II",
            "election": 18,
            "party": "Democrat",
            "state": "Illinois",
            "priority": 2,
            "description": "<p>Adlai Stevenson is the former Governor of Illinois and the previous Democratic nominee for the Presidency. Since his loss, he has spent the last four years building his resume, touring the world, and campaigning vigorously for his party in the midterms. The nomination was supposed to be Stevenson's for the taking, though the decline of Eisenhower's health lured opponents into what became a bitterly contested primary.<br><br>Stevenson's path to the White House is slim to none, and his defeatism has discouraged him from mounting a serious campaign, although he will gladly speak to a greater cause of liberalism.</p>",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/stevenson-1956.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1956 Presidential Election.</h3><p>Wow! You've managed to pull off an upset of a magnitude higher than Truman did just 8 years ago. With, quite literally, the world against you, this achievement is nothing short of a miracle. How you'll govern is up to you. With a firmly Democratic Congress, you should have no trouble enacting said agenda. Globally, you'll surely find an ally in the Soviet Union, perhaps beginning to draw the Cold War to an end. As for 1960, judging by your instincts, you should be a shoo-in, especially if the Republicans nominate your favorite punching bag, Vice President Nixon.</p>",
            "electoral_loss_message": "<h3>Sorry. You have lost the 1956 Presidential Election.</h3><p>This is just about what you expected. You knew the public wasn't on your side, though you can take solace in being every voter's second choice. Given the insurmountable odds, your political career doesn't have to end here. You could continue to travel the world and position yourself as a shoo-in for the next Democratic administration, or maybe you'll try your luck against whoever the Republicans put up in 1960.</p>",
            "no_electoral_majority_message": "<h3>No candidate captured an Electoral College majority.</h3><p>Your allies have to be as frustrated as you are. Having come so close to an outright victory, but split down the middle, whether from a tie or a successful southern splinter. Your first order of business is to prevent any deals that'll see President Eisenhower elected by the Democratic House. From now until January, it seems you'll be getting extra familiar with Speaker Rayburn and Leader Johnson.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 702,
        "fields": {
            "first_name": "T. Coleman",
            "last_name": "Andrews",
            "election": 18,
            "party": "States' Rights",
            "state": "Virginia",
            "priority": 3,
            "description": "'",
            "color_hex": "#FFFF00",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/andrews-1956.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 703,
        "fields": {
            "first_name": "Eric",
            "last_name": "Hass/Other",
            "election": 18,
            "party": "Socialist Labor",
            "state": "New York",
            "priority": 4,
            "description": "'",
            "color_hex": "#00C100",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/hass-1956.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 704,
        "fields": {
            "first_name": "Richard",
            "last_name": "Nixon",
            "election": 18,
            "party": "Republican",
            "state": "California",
            "priority": 5,
            "description": "'",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/nixon-1956.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Richard Nixon is the current Vice President and, before that, a Senator from California. During the 1952 campaign, he caused quite a stir with allegations of corruption, and since then has been denied a major voice in your administration. He is not your ideal governing partner and will likely be made an issue during the campaign by the Democrats.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 705,
        "fields": {
            "first_name": "Henry Cabot",
            "last_name": "Lodge",
            "election": 18,
            "party": "Republican",
            "state": "Massachusetts",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#ff0000",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/lodge-1956.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Henry Cabot Lodge is your former campaign manager and your current Ambassador to the United Nations. While he is not your preferred candidate to replace Vice President Nixon, he has his fans, particularly among the liberal Republicans leading the charge to oust him. By selecting him, you will be signalling that you will be running a more liberal campaign compared to 1952.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 706,
        "fields": {
            "first_name": "Robert B.",
            "last_name": "Anderson",
            "election": 18,
            "party": "Republican",
            "state": "Texas",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#ff0000",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/anderson-1956.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>While he is an unknown to most of the country, Secretary of the Treasury Robert Anderson is your personal choice for running mate. You would cause a stir by selecting him for the role, as he is quite conservative and a southerner, two things you surely will have to answer for during the campaign.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 707,
        "fields": {
            "first_name": "Estes",
            "last_name": "Kefauver",
            "election": 18,
            "party": "Democrat",
            "state": "Tennessee",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/kefauver-1956.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Estes Kefauver has run against you for the nomination twice. He is a Senator from Tennessee and an electric campaigner. While he excited liberal voters, there is no love lost for him from the party establishment, who hold resentment towards him over his investigations into urban corruption. Despite that, enthusiasts in your camp believe your pairing with him will be the best chance to win.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 708,
        "fields": {
            "first_name": "John F.",
            "last_name": "Kennedy",
            "election": 18,
            "party": "Democrat",
            "state": "Massachusetts",
            "priority": 1,
            "description": "<p>Rich kid</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/kennedy-1956.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Senator John F. Kennedy has been a rising star in the party since his victory over Eisenhower pointman Henry Cabot Lodge in 1952. He takes flexible positions on the issues of the day, fitting with your own record, and has even curried favor with the South during the running mate selection process. It remains to be seen whether his religion will be an issue for voters.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 709,
        "fields": {
            "first_name": "Albert",
            "last_name": "Gore",
            "election": 18,
            "party": "Democrat",
            "state": "Tennessee",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/gore-1956.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Albert Gore is the top preference of the party establishment. He is a moderate senator from Tennessee and has no grudges with any major party faction, despite his abstaining from the Southern Manifesto. Despite his moderate record, you will be expected to take a conservative stance on civil rights and the economy to reap the benefits of his selection in the south and the west.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 710,
        "fields": {
            "first_name": "Hubert",
            "last_name": "Humphrey",
            "election": 18,
            "party": "Democrat",
            "state": "Minnesota",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/humphrey-1956.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Hubert Humphrey is a Senator from Minnesota and introduced the infamous Civil Rights plank at the 1948 convention. You're in quite a bind if he's not selected as he has been under the assumption you gave him the nod already to be your running mate. Should you be paired with him this fall, you will certainly open yourself up for a challenging campaign in the south and be expected to take a firm pro-civil rights stance.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 600,
        "fields": {
            "first_name": "Ronald",
            "last_name": "Reagan",
            "election": 17,
            "party": "Republican",
            "state": "California",
            "priority": 1,
            "description": "<p>Since defeating Jimmy Carter in a landslide four years ago, President Reagan has presided over a tumultuous recovery from the stagflation of the 1970s that is just now beginning to bear fruit. His personal charm has thus far allowed him to paper over any controversy that his staunch conservatism may stir up.</p><p>Accounting for a formidable electoral firewall in the Sun Belt and the divided opposition, advisors currently recommend that Reagan take a hands-off approach to the campaign. Will their confidence pay off in November?</p>",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/reagan1984.png",
            "electoral_victory_message": "<h3>Congratulations! You won the 1984 election!</h3><p>This was the expected outcome, but the taste of victory is still sweet. The success of your reelection candidacy has affirmed the efficacy of an optimistic, image-based campaign even in the face of Walter Mondale’s lecturing.</p><p>Very few, yourself included, have considered what’s in store for your second term as President. As long as mission creep doesn’t get the better of your capable staff, you’ll be in a good position to hand the White House off to a Republican like George Bush or Howard Baker in four years.</p>",
            "electoral_loss_message": "<h3>Sorry. You have lost the 1984 election.</h3><p>Even with the revelation of the CIA’s <q>murder manual</q> and a series of poor debate performances, almost nobody saw defeat on the horizon. Your time in national politics has almost certainly come to an end.</p><p>Walter Mondale will waste no time enacting liberal priorities like a nuclear freeze and deficit reduction, much to your dismay. Of course you hope America will prosper under his presidency, but you’re also eager to believe a conservative like Jack Kemp can take back the White House in 1988–with or without your involvement.</p>",
            "no_electoral_majority_message": "<h3>Nobody has won the 1984 election!</h3><p>The electoral college has tied for the first time in over a hundred years. The race will now go to the House of Representatives, where Democrats have an advantage, but maybe you can convince enough Southerners you're more palatable to their interests than Mondale?</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 601,
        "fields": {
            "first_name": "Walter",
            "last_name": "Mondale",
            "election": 17,
            "party": "Democrat",
            "state": "Minnesota",
            "priority": 2,
            "description": "<p>Walter Mondale was Vice President under Jimmy Carter and before that a well-regarded Senator from Minnesota. A New Dealer in the mold of his mentor Hubert Humphrey, Mondale won this year’s primary with strong backing from labor and the Democratic establishment.</p><p>Despite his impressive resume, Mondale is seen as adhering to an outmoded brand of liberalism and has faced criticism for his connections to divisive <q>special interests.</q> He will need to find firm footing on any number of critical issues to make a dent in President Reagan’s Teflon persona this Fall.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/mondale1984.png",
            "electoral_victory_message": "<h3>Congratulations! You won the 1984 election!</h3><p>Even you didn’t expect this outcome going into election night. Your emphasis on the issues has triumphed over Reagan’s Pollyannish view of the country. Make sure to brush up on policy, because the new Democratic majority in the Senate is eager to get to work enacting the promises you made.</p><p>Noting the salience of Reagan’s age in the campaign, Republicans are already hard at work diminishing the importance of your mandate. Still, they are on the backfoot after this shocking result–if all goes well, you’re in good shape to beat Bob Dole in four years.</p>",
            "electoral_loss_message": "<h3>Sorry. You have lost the 1984 election.</h3><p>It’s hard to say you didn’t see it coming, but this loss will take years to get over. Despite his shallow campaign, Reagan will paint his victory as a renewed mandate for conservatism, and the Democratic Party is already rushing to distance itself from New Deal liberalism. It’s likely that Gary Hart will be the nominee in four years, barring an unmitigated catastrophe.</p><p>For the first time in your life, you are truly a private citizen. Even as the Democrats disavow you, you command the respect of a generation of liberals–maybe your influence will earn you an ambassadorship or cabinet position in the future.</p>",
            "no_electoral_majority_message": "<h3>Nobody has won the 1984 election!</h3><p>For the first time in over a hundred years, no candidate has won a majority of electoral votes. The race now goes to the House of Representatives. On paper, you're favored in the Democrat-controlled chamber, but Reagan is already making overtures to more conservative members of the caucus. Good luck!</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 602,
        "fields": {
            "first_name": "Lyndon",
            "last_name": "LaRouche/Others",
            "election": 17,
            "party": "Independent",
            "state": "Massachusetts",
            "priority": 3,
            "description": "'",
            "color_hex": "#FFFF00",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 603,
        "fields": {
            "first_name": "George H. W.",
            "last_name": "Bush",
            "election": 17,
            "party": "Republican",
            "state": "Texas",
            "priority": 5,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/bush1984.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>George Bush is the incumbent Vice President. Reagan's former rival has defined his new role as deferential almost to a fault, and will continue loyally in his service as long as he believes it will pay off in four years.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 604,
        "fields": {
            "first_name": "Geraldine",
            "last_name": "Ferraro",
            "election": 17,
            "party": "Democrat",
            "state": "New York",
            "priority": 8,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/ferraro1984.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Geraldine Ferraro represents relatively conservative areas of Queens in the House of Representatives. A favorite of Tip O’Neill, Ferraro has developed a reputation as a moderate willing to buck Democratic orthodoxy on divisive issues like busing and crime.</p><p>Interest groups and campaign advisors alike recommend that Mondale shake up the race by picking a woman. Despite a limited national profile, Ferraro would please liberals while also appealing to socially conservative <q>Reagan Democrats.</q> However, the Mondale campaign has had little time to fully vet Ferraro’s personal and family finances.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 605,
        "fields": {
            "first_name": "Dianne",
            "last_name": "Feinstein",
            "election": 17,
            "party": "Democrat",
            "state": "California",
            "priority": 9,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/feinstein1984.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Dianne Feinstein is the incumbent Mayor of San Francisco. A popular Democrat in Reagan's home state, Feinstein raises the possibility of winning California and scrambling the President’s electoral math.</p><p>Feinstein has been very openly angling for the vice presidential slot as the Democratic Party convenes in her hometown, and would please women's groups. On the other hand, Mondale would rather not give Reagan an opportunity to tag him as a “San Francisco liberal.”</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 606,
        "fields": {
            "first_name": "Gary",
            "last_name": "Hart",
            "election": 17,
            "party": "Democrat",
            "state": "Colorado",
            "priority": 10,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/hart1984.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Gary Hart gave Mondale a run for his money during the surprisingly narrow Democratic primaries. A Senator from Colorado and one-time campaign manager for George McGovern, Hart represents a new breed of <q>Atari Democrats</q> more concerned with technological advancement than traditional liberal wedge issues.</p><p>After the lengthy nomination contest, Hart’s selection would go a long way to bridge the gap between Mondale’s campaign and younger, Reagan-friendly suburbanites. However, he would demand several policy concessions if he were to join the ticket, and offers little to supporters of Jesse Jackson.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 607,
        "fields": {
            "first_name": "Jesse",
            "last_name": "Jackson",
            "election": 17,
            "party": "Democrat",
            "state": "South Carolina",
            "priority": 11,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/jackson1984.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Jesse Jackson was also a thorn in Mondale’s side during the acrimonious Democratic primary. The self-proclaimed heir to the late Dr. King, Jackson commanded wide swaths of the African American vote despite running a distant third.</p><p>Jackson has kept Mondale on edge in the buildup to the Convention by threatening to withhold his endorsement unless he is considered for the Vice Presidency, but the Reverend’s past comments about New York’s Jewish community leave many in the inner circle wondering whether his selection would be more trouble than it’s worth. Older Black leaders are also skeptical Jackson motivates African American voters as effectively as he claims.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1,
        "fields": {
            "first_name": "Rutherford B.",
            "last_name": "Hayes",
            "election": 1,
            "party": "Republican",
            "state": "Ohio",
            "priority": 1,
            "description": "<p>Rutherford B. Hayes is the incumbent Governor of Ohio, serving on and off since 1868. Hayes also served in the Union Army during the Civil War, even being brevetted Major General for his service during the Army of the Shenandoah in the Valley Campaigns of 1864.</p><p>Although he has experience and a respectable resume, he is not well known outside of Ohio and thus, he must craft a reputation for himself nationwide. He has been noted as a reformer with support for Civil Rights. Hayes will also have to balance distancing himself from President Grant and the corruption of his administration without completely bolting from some of his more well received ideas.</p>",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://itsastronomical.com/assets/1876/rutherford.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1876 election.</h3><p>Despite a strong challenge from Governor Tilden, you will keep the White House under Republican control. Of course, the road ahead is a tough one, as you are faced with cleaning up the corruption and pulling the nation out of this economic slump.</p><p>Depending on how your administration faces these issues, you could leave your successor with a strong economy and a clean government. It seems both the Stalwarts and the Half-Breeds are anxious for the 1880 election.</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 1876 election.</h3><p>It's hard to say this was unexpected, given Tilden's initial lead. Democrats will still control the House of Representatives, albeit with a reduced margin, while the Senate remains in Republican hands.</p><p>Samuel Tilden will be the first Democrat to be elected President since James Buchanan in 1856. It seems that your political career is over -- at least the people of Ohio will remember you fondly.</p>",
            "no_electoral_majority_message": "<h3>Sorry! You have lost in a nail-biter.</h3><p>No candidate achieved a majority of the electoral votes, marking the first time this has happened since 1824. Unfortunately for you, the majority of U.S. states have Democratic control the Congressional delegations, and they will cast their votes for Tilden accordingly.</p><p>It is unlikely you will have another chance in 1880 -- thus, it seems your political career is over.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 2,
        "fields": {
            "first_name": "Samuel J.",
            "last_name": "Tilden",
            "election": 1,
            "party": "Democrat",
            "state": "New York",
            "priority": 2,
            "description": "<p>Samuel Tilden is the incumbent Governor of New York, leading a Democratic sweep of the statewide offices in the 1874 elections. Tilden supported the Union during the Civil War, which will help him blunt attacks from those waving the bloody shirt around. </p><p>Tilden has fought against corruption from the Tammany Hall political machine during his tenure as Governor, and had to overcome incredibly strong opposition from ''Honest John'' Kelly, the leader of Tammany Hall in order to secure the nomination. He starts out as the early favorite to win, due to the unpopularity of the Grant Administration and the lack of reputation of Governor Hayes. Tilden must emphasize his record, attack the corruption in the Grant administration, and balance the interests of the North and South.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://itsastronomical.com/assets/1876/tilden.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1876 election.</h3><p>While it may have looked close for a bit, neither side seems to doubt your victory. You will be the first Democrat elected to the White House since James Buchanan in 1856. Democrats will retain their control over the House of Representatives, whereas the Senate seems to be held by Republicans very narrowly.</p><p>You could likely pass some of your reform-minded policies with support from reformist Republicans. You also are expected to end Reconstruction as soon as possible. If you can pass civil service and other reforms, winning re-election in 1880 will be no trouble at all.</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 1876 election.</h3><p>The excited convention that nominated you didn't seem to translate to an electoral win. Hayes now has the chance to give the Republican Party a fresh start with the American people, and hopefully implement similar reforms that you have promised.</p><p>If you choose to, renomination in 4 years also isn't out of the question. However, it is more likely that you will likely choose to retire.</p>",
            "no_electoral_majority_message": "<h3>Wow! You have won a true nail-biter.</h3><p>No candidate achieved a majority of the electoral votes, marking the first time this has happened since 1824. Fortunately for you, the majority of U.S. states have Democratic controlled congressional delegations, and they will cast their votes for you accordingly.</p><p>If you can pass civil service and other reforms, winning re-election in 1880 will be no trouble at all. Best of luck, President-elect Tilden.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 3,
        "fields": {
            "first_name": "Peter",
            "last_name": "Cooper/Others",
            "election": 1,
            "party": "Greenback",
            "state": "New York",
            "priority": 3,
            "description": "<p>Peter Cooper is the Greenback Party's nominee. It will take an insane amount of spacebarring to get him to victory.</p>",
            "color_hex": "#00C100",
            "secondary_color_hex": "#63eb87",
            "is_active": 0,
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Peter_Cooper_Photograph.jpg/800px-Peter_Cooper_Photograph.jpg",
            "electoral_victory_message": "Congratulations!",
            "electoral_loss_message": "Better luck next time!",
            "no_electoral_majority_message": "Congratulations!",
            "description_as_running_mate": null,
            "candidate_score": 1
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 4,
        "fields": {
            "first_name": "William",
            "last_name": "Wheeler",
            "election": 1,
            "party": "Republican",
            "state": "New York",
            "priority": 20,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://itsastronomical.com/assets/1876/wheeler.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>William Wheeler is a member of the House of Representative from the state of New York. Being from a populus swing state, he may help bring geographic balance to the ticket giving Hayes an edge in a state that is leaning towards its very own Governor Tilden. Winning New York would practically seal an Electoral College win for Hayes, and would likely surprise Tilden, who has expected to win the Empire State.</p>",
            "candidate_score": 0
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 5,
        "fields": {
            "first_name": "Frederick T.",
            "last_name": "Frelinghuysen",
            "election": 1,
            "party": "Republican",
            "state": "New Jersey",
            "priority": 22,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://itsastronomical.com/assets/1876/fred.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Frederick T. Frelinghuysen is an incumbent Senator from New Jersey, and a member of the well-known Frelinghuysen family. He is considered a Radical Republican, who has taken strong stances on punishing former Confederates. At the same time, he has allied himself with the Stalwart faction, which may hurt Hayes' image of a reformer.</p>",
            "candidate_score": 0
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 6,
        "fields": {
            "first_name": "Thomas A.",
            "last_name": "Hendricks",
            "election": 1,
            "party": "Democrat",
            "state": "Indiana",
            "priority": 24,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://itsastronomical.com/assets/1876/hendricks.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Thomas Hendricks is the outgoing governor of Indiana. His presence on the ticket alone will certainly help in the crucial swing state of Indiana. While much of his agenda has been blocked by the Republican-controlled legislature, Hendricks has been noted as a reformer. He also has served as a Senator and Representative, giving him plenty of experience. However, Hendricks is is far more sympathetic to the Greenback cause, which will help or hurt the ticket depending on the state.</p>",
            "candidate_score": 0
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 7,
        "fields": {
            "first_name": "Winfield Scott",
            "last_name": "Hancock",
            "election": 1,
            "party": "Democrat",
            "state": "Pennsylvania",
            "priority": 26,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://itsastronomical.com/assets/1876/hancock.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Winfield Scott Hancock is the Major General and Civil War hero from Pennsylvania, who also sought the Democratic nomination this year. Although he has never held public office, his Union general status can help deflect attacks from those waving the bloody shirt. His most notable service during the Civil War was as a commander at the Battle of Gettysburg. He also has not taken a stance on the money issue. Party leaders would prefer someone such as Hendricks, but if Tilden is looking to win Pennsylvania, having the convention select Hancock will certainly help.</p>",
            "candidate_score": 0
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 400,
        "fields": {
            "first_name": "William Howard",
            "last_name": "Taft",
            "election": 2,
            "party": "Republican",
            "state": "Ohio",
            "priority": 2,
            "description": "<p>William Howard Taft is the Secretary of War. President Theodore Roosevelt had designated him as his successor for the Republican nomination, despite Taft's reluctance. After facing only token opposition in the newly-established primary system, Taft is the odds-on favorite to win the election and secure a fourth term for the Republican Party.</p><p>Still, Bryan is expected to run a populist and feverish campaign, which may undercut Taft's advantage. Taft must keep both the ascendant progressive wing and the conservative faction of his party unified if he wishes to win this election. ",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/taft.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1908 election.</h3><p>This was to be expected, of course, given the prosperity of the time. You have managed to defeat Bryan in his third, and likely final attempt at the Presidency.</p><p>Where you go from here is up to you. Many are expecting tariff reform, and other progressive measures. Some worry about a rift in the party, which you should take note of when dealing with Theodore Roosevelt. Who knows what the Colonel might do...</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the 1908 election.</h3><p>It appears that Bryan's quixotic crusade has captured the imagination of enough voters. Many Republicans believe that this election was winnable, and the party may split further along a progressive-conservative divide.</p><p>It's unknown where this leaves the country. Bryan enters office at a time of great prosperity, but he will have to deal with a Republican Senate. Hopefully, divided government can restrain his worst tendancies. It's unlikely you will be nominated again, but you don't mind all too much.</p>",
            "no_electoral_majority_message": "<h3>No candidate has captured an Electoral College majority.</h3><p>Elections for Congress have also resulted in an even split among members, and it is extremely unclear who might ultimately win this election. Best of luck in what is sure to be a contentious process.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 401,
        "fields": {
            "first_name": "William Jennings",
            "last_name": "Bryan",
            "election": 2,
            "party": "Democrat",
            "state": "Nebraska",
            "priority": 1,
            "description": "<p>William Jennings Bryan has accepted the Democratic mantle for the third time after facing minimal opposition from his own party members. After the conservative campaign of Alton Parker four years prior, Bryan is eager to push the party towards a more progressive agenda.</p><p>It will not be an easy race for Bryan, however. Though he is expected to energize turnout in the West, the Democrats have lost the last three elections, and Bryan will need to find a way to dissuade reform-minded voters from sticking with Taft and the Republican Party.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/bryan.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1908 election.</h3><p>After three attempts, it appears that ''The Great Commoner'' will finally become President of the United States. This will be a shock to many -- most of all, the Republicans, who mocked your campaign as a quixotic crusade. Many of your supporters are overwhelmed with joy.</p><p>It appears that with these returns, the House will be won by the Democrats, while Republicans will retain the Senate. The defeat of Speaker Joseph Cannon is <i>cause célèbre</i> for progressives and Democrats alike.</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the 1908 election.</h3><p>You have failed on your third attempt to capture the Presidency. Hopefully, your returns were stronger than those you had in 1896 or 1900. Down the ballot, many progressive Democrats were able to outperform you.</p><p>It appears that Taft has been able to secure a workable Congressional majority and will put forth his agenda -- some members of Congress have begun to discuss tariff increases. Your political career is very likely over, but perhaps 1912 will be the year Democrats finally regain executive power.</p>",
            "no_electoral_majority_message": "<h3>No candidate has captured an Electoral College majority.</h3><p>Elections for Congress have also resulted in an even split among members, and it is extremely unclear who might ultimately win this election. Best of luck in what is sure to be a contentious process.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 402,
        "fields": {
            "first_name": "Eugene",
            "last_name": "Debs",
            "election": 2,
            "party": "Socialist",
            "state": "Indiana",
            "priority": 3,
            "description": "'",
            "color_hex": "#00C100",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 403,
        "fields": {
            "first_name": "Eugene",
            "last_name": "Chafin/Others",
            "election": 2,
            "party": "Prohibition",
            "state": "Illinois",
            "priority": 4,
            "description": "'",
            "color_hex": "#FFFF00",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 405,
        "fields": {
            "first_name": "James S.",
            "last_name": "Sherman",
            "election": 2,
            "party": "Republican",
            "state": "New York",
            "priority": 7,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/sherman.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Congressman James Sherman is the candidate of the New York delegation and, more importantly, Speaker Joe Cannon. Roosevelt's rivals hope that his nomination will provide much-needed balance to the ticket, given your role as his successor. Still, Sherman has minimal appeal to progressives within the party, which means your campaign will need to spend more time securing their support.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 406,
        "fields": {
            "first_name": "Albert",
            "last_name": "Beveridge",
            "election": 2,
            "party": "Republican",
            "state": "Indiana",
            "priority": 8,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/beveridge.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>If Sherman is unappealing to Taft, Senator Beveridge of Indiana is the most likely choice should he choose to rally delegates behind him. Though hesitant to accept the nomination, Taft's managers believe he can be won over for the role with enough convincing. Beveridge has had a far more progressive tenure and is quite reform-focused. Of course, his selection may cause issues with the conservative sectors of the Republican party.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 407,
        "fields": {
            "first_name": "John W.",
            "last_name": "Kern",
            "election": 2,
            "party": "Democrat",
            "state": "Indiana",
            "priority": 5,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/johnkern.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>John Kern has served as a state Senator in Indiana and ran twice for Governor of Indiana. Kern has a progressive reputation and is known within his state as a strong, reform-minded individual. It should come as no surprise that the Democratic Convention is more than happy to nominate him by acclamation. Still, Kern lacks serious experience and has low name recognition outside of his home state -- admittedly, an electorally important one.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 408,
        "fields": {
            "first_name": "Charles A.",
            "last_name": "Towne",
            "election": 2,
            "party": "Democrat",
            "state": "New York",
            "priority": 6,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/towne.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Charles Towne is a former Congressman -- serving as both a Representative and a Senator from Minnesota, before later serving a single term in the House from New York. His ties to Minnesota, though partially severed, may help unite the party after Minnesota Governor John Johnson's failed bid against Bryan. In addition, a former Republican may be an unorthodox selection that could help him appeal to reform-minded Republicans.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 409,
        "fields": {
            "first_name": "Archibald",
            "last_name": "McNeill",
            "election": 2,
            "party": "Democratic",
            "state": "Connecticut",
            "priority": 9,
            "description": "'",
            "color_hex": "#3400c2",
            "secondary_color_hex": "#a3a9ff",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/mcneil.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Archibald McNeill is a businessman and former State Senator from Connecticut. Much like Bryan's running mate during his first campaign, McNeill has wealth that can help fund a campaign and appeal to the conservative wing of the party, largely located within the northeast. However, selecting a businessman with few political connections has plenty of downsides, especially with so many reform-minded voters up for grabs.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 200,
        "fields": {
            "first_name": "Thomas",
            "last_name": "Jefferson",
            "election": 24,
            "party": "Republican",
            "state": "Virginia",
            "priority": 1,
            "description": "<p>Thomas Jefferson is the sitting vice president. The primary author of the Declaration of Independence and leading proponent of democracy and natural rights, Jefferson is considered by many Americans to be the nation’s chief thinker and philosopher.<br><br>In 1796, Jefferson narrowly lost the presidency to John Adams after the Federalists castigated him as a dangerous, godless revolutionary and the nation’s “chief Jacobin”. To win, Jefferson will need to manage his reputation from personal attacks while warding off the machinations of Alexander Hamilton, who seeks to manipulate the Election from the shadows.</p>",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1800/jlFClRc.png",
            "electoral_victory_message": "<h3>Congratulations, you appear to have won the Election of 1800.</h3><p>As expected, your party has defeated John Adams and his Federalists. However, it will soon emerge that you have not won outright but, rather, tied among the Electors with Burr. In the subsequent House contingent, Burr will attempt various schemes to steal the presidency which will only be thwarted by the concerted efforts of you, Adams, and—shockingly—Alexander Hamilton. The bitter feelings from this contest will destroy Burr’s credibility among Republicans and indirectly lead to Hamilton’s death four years later.<br><br>You will move past all of this. Your decisions on the Louisiana Purchase, the judiciary, the national debt, and more will set the model for the later development of the United States and erase Adams’s vision of a centralized, industrial nation. Your successes will be immortalized while most will choose to forget or ignore your failings on slavery, your personal conduct, your aggressive acquisition of Native lands. Though you will both die on the same day, you will be immortalized as one of America’s greatest presidents while Adams is reduced to a mediocrity. You, not he, shall be remembered as the father of all that transpires over the following 226 years.</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the Election of 1800!</h3><p>Though weighed down by Federalist intrigues, you have suffered a humiliating failure in a contest that many thought skewed in the favor of you and your party. This development is dire for your party and it is also unexpectedly so for John Adams. Instead of being elevated to a second term, the would-be tyrant finds himself outschemed by Alexander Hamilton, tied in Electoral votes with his running mate, Charles Cotesworth Pinckney.<br><br>You will reject Adams’s entreaties for support in the contingent, embittered by your loss and determined to retire from politics. Your coalition will help elevate Pinckney and demote Adams to the vice presidency. From Virginia, you will hear fearful developments—of Hamilton handpicking Pinckney’s cabinet, of Hamilton being elevated to commander-in-chief, of a military build-up in anticipation of war with Spain and France. Though many will write seeking advice, you will ignore most of these, trying to content yourself with a life of splendid mediocrity.<br><br>At one time, you might have set the mold for this Nation and its development. Instead, you shall be forced to bear witness to the awful fruits of John Adams and his success.</p>",
            "no_electoral_majority_message": "<h3>No one has won the Election of 1800!</h3><p>You have suffered a humiliating failure in a contest many thought skewed in your favor. Your ineptitude in managing both your party and countering Federalist schemes has resulted in no candidate receiving a majority of Elector votes. As outlined in the Constitution, the Election shall now be decided by Congress deciding among the top-five vote recipients.<br><br>Adams’s maladministration will be viewed as disqualifying by Federalists and your poor party management viewed similarly by Republicans. Unable to push the Congress to elevate Pinckney, Hamilton will begrudgingly support Monroe over the “unprincipled” Burr—resulting in his election. You will leave politics to manage your estate, but not before castigating Monroe for his coup. He shall achieve little in his term and great dissatisfaction with his leadership shall cause an exodus of many members. By 1816, great disappointment with both parties and an inability to navigate amid hostile powers shall lead Winfield Scott to prevail as a nonpartisan leader. He and Washington will be immortalized as the Fathers of the Nation while you, Adams, and the parties you led descend into obscurity.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 201,
        "fields": {
            "first_name": "John",
            "last_name": "Adams",
            "election": 24,
            "party": "Federalist",
            "state": "Massachusetts",
            "priority": 1,
            "description": "<p>John Adams is the sitting President of the United States. A distinguished lawyer, a skilled negotiator, the former vice president, and a major revolutionary thinker, John Adams believes himself the only man qualified for the Executive Mansion.<br><br>This inflated sense of self-importance has earned him many enemies. The French Revolution and his fear for what it may represent also has led him to pursue unpopular policies—creating a new “Additional Army”, imposing harsh taxes, and pursuing prosecutions of immigrants and political opponents. These actions have outraged Jeffersonians while doing little to satisfy the allies of Alexander Hamilton, many of whom seek a more malleable vessel for their will.</p>",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1800/QjqpqTx.png",
            "electoral_victory_message": "<h3>You appear to have won the Election of 1800.</h3><p>Defying every prediction of calamity, you are astonished to find that you have prevailed over popular discontent to win this contest. But the celebrations in Quincy will be fleeting. Soon it will emerge that you have not won outright but instead tied with your running mate, Charles Cotesworth Pinckney. Then the meaning of all of Hamilton’s intrigues will dawn upon you.<br><br>Though you will plead and beg, your Federalist compatriots in the Congress will abandon you. An embittered Jefferson will reject your entreaties. You will watch in horror as the House selects Pinckney and forces you back into the role of Vice President. You shall see Hamilton made commander-in-chief, your compromise with the French shredded, the Republican House ignored, the Sedition Acts employed to extremes never dreamt of.<br><br>You see all this transpire knowing that it was you and your concessions that made this possible. In thwarting the Jacobins, you midwifed a Napoleon. You, not Jefferson, shall be remembered as the man who delivered all the misfortunes that follow.</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the Election of 1800!</h3><p>As expected the seeds of discontent and division among the Federalists and various internal turmoils have sunk your prospects for the presidency. You will console yourself in your final months by doing all you can to ensure good government— indicating your support for the principled Jefferson over the ambitious Burr in the 1801 contingent election, shepherding a convention with the French through Congress, filling as many posts as you can with Federalists to temper Jefferson’s follies.<br><br>You will then return to Quincy for a life of quiet farm work. You will outlive friend and foe alike—Hamilton, Abigail. Your son shall become president and then your name will recede from public memory. At the end of your life, you will come to understand why so many tormented you and accept a world that no longer has need of your ability. On your deathbed, hopeful for this Nation’s future and the democratic spirit which still flows through it, you shall utter one final sentence, “Jefferson lives.”</p>",
            "no_electoral_majority_message": "<h3>No one has won the Election of 1800!</h3><p>While you have denied Jefferson and his Republicans a majority of votes, various schemes and your own ineptitude in managing Hamilton has resulted in no candidate receiving a majority of Elector votes. As outlined in the Constitution, the Election shall now be decided by Congress deciding among the top-five vote recipients.<br><br>You will be cast out as a contender early in this process—too unpopular among all factions. Federalists fearful of an atheistic Jefferson and Republicans fearful of acting president John Marshall shall join together to elevate Aaron Burr as President, believing him to be more easily controlled. Instead, Burr shall reveal himself as an implaccable Republican force, more radical than you believed even Jefferson to be. He shall unwisely expand suffrage, break apart Federalist control of the banks, and undertake a dangerous and costly war with Britain. Sustained by a system of spoils, his popularity among the rabble, and many abuses of the Constitution, he shall serve many ignoble terms. His legacy will outshine both you and Jefferson.<br><br>You both shall die on July 4, 1824. One month later, cajoled by Philip Hamilton, New England will attempt secession. </p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1003,
        "fields": {
            "first_name": "Charles Cotesworth",
            "last_name": "Pinckney",
            "election": 24,
            "party": "Federalist",
            "state": "South Carolina",
            "priority": 1,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1800/BJdfVSf.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "<p>Charles Cotesworth Pinckney is best known for helping organize South Carolina’s armed resistance to British rule and for helping secure ratification of the federal constitution in South Carolina. He is a successful lawyer and plantation owner who has refused multiple appointments from Washington and Adams. Most recently, Adams attempted to appoint him as an ambassador to France and his subsequent mistreatment nearly precipitated an open war.<br><br>Pinckney's presence in this race is an irritant for Adams. Though good-natured and well-liked, he is considered by Adams to be a man of marginal political talents who has been put forward by Hamilton's allies as part of a scheme to exploit federal election rules. Adams worries that Hamilton may try to weaponize Pinckney to keep both Adams and Jefferson out of the Executive Mansion.</p>",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1004,
        "fields": {
            "first_name": "Aaron",
            "last_name": "Burr",
            "election": 24,
            "party": "Republican",
            "state": "New York",
            "priority": 1,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1800/850xMgU.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "<p>In an age where few men are willing to dirty their hands working the room, Aaron Burr has made a name for himself as a campaigner of his considerable talents. His ability to glad-hand with the common man and New York elites alike is unmatched in the young Republic. He is popular in his home of New York City, a former senator and attorney general, and a successful banker.<br><br>While he shares Jefferson and Adams’s enmity toward Alexander Hamilton, Burr is viewed with suspicion by both men. He has a reputation for craftiness and intrigue. There are questions about the depths of his commitment to the continued leadership of Jefferson atop the Republican party and to the Republic itself.</p>",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1005,
        "fields": {
            "first_name": "George",
            "last_name": "Clinton",
            "election": 24,
            "party": "Republican",
            "state": "New York",
            "priority": 1,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1800/3t6iB9C.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "<p>At 61, George Clinton is known as the Father of New York. While he had a distinguished military career in both the French and Indian War and the Revolutionary War, Clinton is now best-known as the longest serving governor in the young Republic—with a tenure stretching from 1777 until his retirement in 1795. <br><br>Clinton is well-respected in Republican circles, not just for his ardent support of the farmer and yeoman class but for his deep skepticism of federal authority. He opposed the US Constitution and has consistently advocated for states’ rights. His commitments here go further than even Jefferson, whom he distrusts. This combined with his age, general disinterest in campaigning, and refusal to engage in any form of intrigue could make him a difficult partner in politics and government.</p>",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1006,
        "fields": {
            "first_name": "Samuel",
            "last_name": "Adams",
            "election": 24,
            "color_hex": "#0000FF",
            "is_active": 0
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1007,
        "fields": {
            "first_name": "James",
            "last_name": "Monroe",
            "election": 24,
            "color_hex": "#0000FF",
            "is_active": 0
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1008,
        "fields": {
            "first_name": "John",
            "last_name": "Langdon",
            "election": 24,
            "color_hex": "#0000FF",
            "is_active": 0
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1009,
        "fields": {
            "first_name": "John",
            "last_name": "Jay",
            "election": 24,
            "color_hex": "#FF0000",
            "is_active": 0
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 260,
        "fields": {
            "first_name": "Franklin D.",
            "last_name": "Roosevelt",
            "election": 26,
            "party": "Democrat",
            "state": "New York",
            "priority": 1,
            "description": "<p>FDR has served as New York Governor since 1929. He comes from two storied families—the Delanos and the Roosevelts—and had known a life of unthinkable privilege until his sudden debilitating battle with polio. Losing the use of his legs, this hardship has solidified a resolve in Roosevelt that government aid to the needy is a matter of social duty, not mere charity.</p><p>As Governor of the largest state, Roosevelt built on his decades of political contacts—dating back to his time in the Navy Department during the Great War and his tutelage under Al Smith—to assemble a juggernaut of a presidential campaign. With one eye on the presidency, FDR views his vast public works programs and economic relief in the Empire State as the forerunner of his even more ambitious national plans.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1932/meUEMQV.png",
            "electoral_victory_message": "<h3>Happy Days Are Here Again!</h3><p>With a third of the nation unemployed and a sense of fear pervading the country akin to the Dark Ages, perhaps the odds were always in your favor. But don't kid yourself, things could have gone wrong at any moment. Shortly after your triumph, they nearly would in Miami, where a crazed gunman will barely miss you, and claim the life of the mayor.</p><p>You have triumphed over polio, over depression, and now even over death itself. Yet nothing can prepare you for the hard times ahead. In-between the election and your inauguration, the banking system is pushed past the breaking point, bringing the nation to a terrifying halt. As you stare outside the window on the train to Washington, the enormity of the crisis at hand weighs heavy on the heart.</p>",
            "electoral_loss_message": "<h3>Sorry. You have lost the 1932 Presidential Election.</h3><p>To say this comes as a blow would be a gross understatement. With the nation facing its worst financial calamity in history, how could you fail to unseat Herbert Hoover? Democrats won't waste a moment engaging in finger-pointing after their divisive convention this Summer.</p><p>Unfortunately for you, seeing as your nomination was already a difficult feat, it seems your political career is at an end. Perhaps you can retire to Warm Springs and work on your polio foundation there. It would be a noble legacy.</p>",
            "no_electoral_majority_message": "<h3>Fear Itself.</h3><p>The Great Depression is the greatest crisis this nation has stared down since the Civil War, and now it too may end in one. With the banking system in tatters and the societal fabric of the nation tearing apart, even American democracy itself is in doubt. There is no saying what happens now. As the House prepares to vote, the simmering rage which swept the country these past three years reaches a boiling point.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 261,
        "fields": {
            "first_name": "Herbert",
            "last_name": "Hoover",
            "election": 26,
            "party": "Republican",
            "state": "California",
            "priority": 2,
            "description": "<p>Herbert Hoover is the unpopular incumbent President of the United States. Elected in a landslide in 1928 against FDR's mentor, Hoover's improbable rags-to-riches story at one time made him the most beloved man in America. Raised in a shack in West Branch, Iowa, and embarking on a lifetime of ingenuity taking him to China during the Boxer Rebellion and war-ravaged Europe in the throes of famine, it was inevitable that one day Hoover would land in the White House.</p><p>But the economic crash of 1929 ended all hopes of another four years of business-as-usual Republican governance, and Hoover's perceived inaction has all-but-fatally doomed his presidency. Worse yet, the major programs Hoover has to his name have worsened the crisis in the eyes of millions. It will take Heaven and Earth for Hoover to prove to the American people that he still has what it takes to lead.</p>",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1932/04PBADT.png",
            "electoral_victory_message": "<h3>Wow! You have won the 1932 Presidential Election.</h3><p>After you glided to the presidency just four short years ago, few could have anticipated the endurance test your term would turn out to be. But those who knew you and your life story best never wavered. The American people have placed their confidence in you once again. Perhaps they felt your ambitious public works projects and the RFC were beginning to turn things around?</p>",
            "electoral_loss_message": "<h3>Sorry. You have lost the 1932 Presidential Election.</h3><p>This comes as a bitter pill to swallow, but after seeing the anger roiling the country in these final weeks, it is an expected one. Few men have as many stunning accomplishments and failures as you. But there is no time to wallow in your misery. Amidst the four-month long transition to Roosevelt, the already wobbling banking system is now on the brink of collapse. The hardest times are yet to come.</p>",
            "no_electoral_majority_message": "<h3>Fear Itself</h3><p>In these angry days, it is anyone’s guess what happens now. Riots are already breaking out in Washington, with an angry mob gathering outside the White House. There’s no MacArthur to save you now. Hunker down and pray that you, and the country, can make it through these next four months alive. They will be the hardest any American will ever experience.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 262,
        "fields": {
            "first_name": "Norman",
            "last_name": "Thomas/Others",
            "election": 26,
            "party": "Socialist",
            "state": "New York",
            "priority": 3,
            "description": "'",
            "color_hex": "#b60e38",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 263,
        "fields": {
            "first_name": "John Nance",
            "last_name": "Garner",
            "election": 26,
            "party": "Democrat",
            "state": "Texas",
            "priority": 5,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1932/9dJa0LZ.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>John Garner is a Texas Congressman and Speaker of the House. A 19th century pork-barrel politician, Garner is known for his heavy-handed maneuvering on the Hill and a harsh temper. Presiding over a three-vote majority in the chamber, Garner has sought to work with Hoover on fiscal matters, particularly balancing the budget, even if it means unpopular tax increases.</p>\n\n<p>Most importantly, Garner's selection would swing the Texas delegation behind FDR at the Democratic Convention, making his path to the nomination easier.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 264,
        "fields": {
            "first_name": "Albert",
            "last_name": "Ritchie",
            "election": 26,
            "party": "Democrat",
            "state": "Maryland",
            "priority": 6,
            "description": "",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1932/VSmLK2q.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Albert Ritchie is the four-term Governor of Maryland. A highly experienced politician, Ritchie has been angling for the presidency himself this year, but now appears likely to throw the Maryland delegation behind Newton Baker in the event of a deadlock.</p><p>Courtly and conservative, Ritchie would please southerners in the party, even if the newspapers ridicule his lack of name recognition nationally. But his callous rhetoric towards the unemployed in his state may rub voters the wrong way, remarking that “I do not know where you get the idea that anybody is starving in this state, no such conditions exist here.”</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 265,
        "fields": {
            "first_name": "Newton",
            "last_name": "Baker",
            "election": 26,
            "party": "Democrat",
            "state": "Ohio",
            "priority": 7,
            "description": "'",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1932/eeDIWXu.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Newton Baker is the former Secretary of War. A proud Wilsonian internationalist, Baker rubs isolationists and anti-imperialists in the party the wrong way, and may ignite the largely dormant Bryan faction, including William Randolph Hearst.</p><p>Since leaving government, Baker has worked as an attorney for utility companies, endearing himself to big business and military veterans. Baker is widely regarded as an attractive compromise candidate, should the convention deadlock.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 266,
        "fields": {
            "first_name": "William Gibbs",
            "last_name": "McAdoo",
            "election": 26,
            "party": "Democrat",
            "state": "California",
            "priority": 8,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1932/4myQKDX.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>William Gibbs McAdoo is the former Secretary of the Treasury and the late President Wilson’s son-in-law. Having run for president twice himself, in 1920 and 1924, some in the party view McAdoo as yesterday’s man, but he still commands a large following in the all-important California delegation.</p><p>A lifelong “dry” on the Prohibition issue, McAdoo has signaled that he’s willing to change his mind if the party reaches a “wet” consensus. More alarming is his open courting of the Klan vote back in 1924, which could jeopardize Roosevelt’s support among northern blacks this Fall.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 267,
        "fields": {
            "first_name": "Charles",
            "last_name": "Curtis",
            "election": 26,
            "party": "Republican",
            "state": "Kansas",
            "priority": 9,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1932/ep3n3Xh.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Charles Curtis is the sitting Vice President of the United States. At age seventy-three, there is a growing party consensus that Curtis does not have the stamina to serve another four years. But if Hoover is to have any chance at re-election, it will have to be with a unified party behind him. A bitter nominating contest over the running mate slot would all but doom him.</p><p>Popular in the farm states, Curtis is a conservative Republican and the first Native American Vice President in history. He has been a loyal soldier for your administration, often casting tie-breaking votes in the Senate after 1930 midterm defeats. Curtis’ sister, Dolly, however, has become a running joke in Washington social circles for her extravagant parties amidst financial ruin nationally.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 268,
        "fields": {
            "first_name": "Charles",
            "last_name": "Dawes",
            "election": 26,
            "party": "Republican",
            "state": "Illinois",
            "priority": 10,
            "description": "'",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1932/Mj8Gh3E.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Charles Dawes is the former Vice President of the United States and present Ambassador to the United Kingdom. An influential figure in diplomatic circles, Dawes is a traditional internationalist pro-business Republican. His association with the Coolidge years may help or hurt, depending on whether Hoover intends to run a conservative campaign or not.</p><p>There are additional concerns about dropping the incumbent Vice President in the midst of a bitter contest.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 269,
        "fields": {
            "first_name": "Hiram",
            "last_name": "Johnson",
            "election": 26,
            "party": "Republican",
            "state": "California",
            "priority": 1,
            "description": "",
            "color_hex": "#ff0000",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1932/1wVJjHV.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>Hiram Johnson is a maverick Senator from California and one of the most prominent progressives in the country. Johnson’s selection would send shockwaves through the Republican Party, after he bolted the GOP to run on Theodore Roosevelt’s “Bull Moose” ticket in 1912. But if he is not selected, Johnson is threatening to endorse FDR instead.</p><p>There are additional concerns about dropping the incumbent Vice President in the midst of a bitter contest.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 270,
        "fields": {
            "first_name": "Grover",
            "last_name": "Cleveland",
            "election": 27,
            "party": "Democrat",
            "state": "New York",
            "priority": 2,
            "description": "<p>Despite his loss four years prior, Grover Cleveland has been renominated by the Democrats and is expected to win the election against Benjamin Harrison.</p><p>Recent Democratic gains in much of the Midwest gives the former President much reason to be confident in his ability to win. The large amounts of spending by Congress plays well into Cleveland's message of responsible finance and clean, honest government. Cleveland can focus on attacking Harrison against his own record, or attempt to win back support out west by moderating on his monetary stances.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1892/cleveland.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 2000 election.</h3><p>Though it was perhaps expected, you could have easily faltered at a number of points. Credit to you for pulling through.</p><p>On the political front, you can continue the Clinton legacy and strengthen Social Security for generations to come. Perhaps you can succeed on health care where Clinton came up short? Or maybe you can create a future of renewable energy for America. Just be wary of a (George or Jeb?) Bush challenge in 2004.</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 2000 election.</h3><p>Surely the second-guessing will be intense, but if things were close you could probably run again in 2004.</p><p>It seems that with George W. Bush and a Republican majority, the United States can expect some conservative policy-making over the next four years. Hopefully Bush comes through on his promise to govern in a bipartisan, conciliatory manner. A lot should depend on the margin of his victory, and whether it was large or small.</p>",
            "no_electoral_majority_message": "<h3>Sorry! You have lost in a squeaker.</h3><p>No candidate achieved a majority of the electoral votes, for the first time since 1824. Unfortunately for you, a majority of states have Republican controlled congressional delegations.</p><p>It seems that with George W. Bush and a Republican majority, the United States can expect some conservative policy-making over the next four years. Hopefully Bush comes through on his promise to govern in a bipartisan, conciliatory manner.</p>",
            "description_as_running_mate": "''",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 271,
        "fields": {
            "first_name": "Benjamin",
            "last_name": "Harrison",
            "election": 27,
            "party": "Republican",
            "state": "Indiana",
            "priority": 1,
            "description": "<p>President Benjamin Harrison enters the 1892 campaign facing several headwinds. Elected in 1888 while losing the \"popular vote\" to Cleveland, Harrison has struggled to enact much of his agenda, most notably a failed voting rights law.</p><p>Initially opposed to running, Harrison has only pressed forth to oppose James Blaine's attempts to secure the nomination for himself. Harrison hopes to win enough of the Midwest by defending the so-called \"McKinley tariffs\" passed in 1890. He could also stake the campaign on the failed voting rights law blocked by the Senate.</p>",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1892/harrison.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 2000 election.</h3><p>Confounding the predictions of many experts, you were able to turn the tables on Al Gore, in spite of the economy and Clinton's popularity.</p><p>On the political front, you can push for tax cuts to spur the economy and return the budget surplus to the American people. You might also pursue education and immigration reform, individual Social Security accounts, and new laws to defend the family and the sanctity of life.</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 2000 election.</h3><p>Perhaps it was always a long-shot, with the Democrats in such a commanding position after eight years of Bill Clinton. In any case, at least you are still the Governor of Texas.</p><p>Expect Al Gore to unleash a new round of government programs and environmental regulations. You are still youngish, however. If the election was close this time, perhaps you can run again in 2004, or work on behalf your brother Jeb.</p>",
            "no_electoral_majority_message": "<h3>Wow! You have won in a squeaker.</h3><p>No candidate achieved a majority of the electoral votes, marking the first time this has happened since 1824. Fortunately for you, the majority of U.S. states have Republican controlled congressional delegations, and they will cast their votes accordingly.</p><p>Given the incredibly close nature of the election, you will surely be expected to govern as a moderate, conciliatory President. Right??</p>",
            "description_as_running_mate": "''",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 272,
        "fields": {
            "first_name": "James",
            "last_name": "Weaver",
            "election": 27,
            "party": "Populist",
            "state": "Iowa",
            "priority": 3,
            "description": "<p>The emerging Populist Party, following success in the 1890 elections, has nominated James Weaver, a former Congressman from Iowa.</p><p>Weaver starts out in a solid position out in the Western states, where his stance in favor of the unlimited coinage of silver has much support amongst members of both parties. However, the Populists hope to compete in the former Confederacy, which might bring problems for Weaver given his Union service in the Civil War.</p>",
            "color_hex": "#00C100",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1892/weaver.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 2000 election.</h3><p>This was definitely not supposed to happen. Good luck!</p>",
            "electoral_loss_message": "<h3>As expected, you have lost the 2000 election.</h3><p>The legacy of this campaign depends on a couple of factors. First of all, did you receive 5% of the popular vote? If so, congratulations! You will enable the Green Party to run a vigorous campaign in 2004 and present a true choice to the American people. Also, the Democrats were a little peeved that you \"stole\" votes from them in this election. Hopefully that doesn't lead to a backlash.</p>",
            "no_electoral_majority_message": "<h3>Wow! No candidate received 270 electoral votes, but the House will elect George W. Bush as President.</h3><p>Did you receive 5% of the popular vote? If so, congratulations! You will enable the Green Party to run a vigorous campaign in 2004 and present a true choice to the American people. Also, the Democrats were a little peeved that you \"stole\" votes from them in this election. Hopefully that doesn't lead to a backlash, especially since they will lose the vote in the House.</p>",
            "description_as_running_mate": "''",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 274,
        "fields": {
            "first_name": "John",
            "last_name": "Bidwell/Others",
            "election": 27,
            "party": "Prohibition",
            "state": "California",
            "priority": 4,
            "description": "''",
            "color_hex": "#FFFF00",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/''",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "''",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 275,
        "fields": {
            "first_name": "Whitelaw",
            "last_name": "Reid",
            "election": 27,
            "party": "Republican",
            "state": "New York",
            "priority": 5,
            "description": "''",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1892/reid.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>Whitelaw Reid is a diplomat and publisher who has long held ties to the Republican Party. With Morton being dropped from the ticket, Reid is the safe and standard choice to be Harrison's running mate, given his ability to run a vigorous campaign.</p><p>It should be noted that Reid does hold some conservative views on business, which could agitate and push away the growing Populist movement.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 276,
        "fields": {
            "first_name": "William",
            "last_name": "McKinley",
            "election": 27,
            "party": "Republican",
            "state": "Ohio",
            "priority": 6,
            "description": "''",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1892/mckinley.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>William McKinley is the Governor of Ohio, and was previously a Congressman before being turned around in the 1890 Democratic rout. He is, of course, also the namesake of the McKinley tariff, which he helped draft.</p><p>By selecting him, the Republican Party would be aggressively staking their support on the tariff issue. McKinley's personal ambition may also get in the way, as he attempted to position himself as a candidate at the 1892 convention.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 277,
        "fields": {
            "first_name": "Henry",
            "last_name": "Lodge",
            "election": 27,
            "party": "Republican",
            "state": "Massachusetts",
            "priority": 7,
            "description": "''",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1892/lodge.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>Henry Lodge is a Congressman from Massachusetts, most well known for drafting the Federal Elections Bill, known by supporters as the ''Lodge Bill'' and detractors as the ''Force Bill''. Still, Lodge is relatively young and would be capable of running an energetic campaign against the Democrats and Populists.</p><p>If nominated to be Harrison's running mate, the voting rights law would be one of the top issues of the campaign, which may help or hurt depending on Harrison's strategy.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 278,
        "fields": {
            "first_name": "Adlai",
            "last_name": "Stevenson",
            "election": 27,
            "party": "Democrat",
            "state": "Illinois",
            "priority": 9,
            "description": "''",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1892/stevenson.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>Adlai Stevenson is the former assistant Postmaster General and Congressman. He is from Illinois, a crucial and large state that Cleveland hopes to win, and he may help keep the South in line due to his opposition on the so-called ''Force Bill''.</p><p>However, Stevenson is pro-Silver, something Cleveland would have to deal with, or attempt to use to his advantage.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 279,
        "fields": {
            "first_name": "Henry",
            "last_name": "Watterson",
            "election": 27,
            "party": "Democrat",
            "state": "Kentucky",
            "priority": 10,
            "description": "''",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1892/watterson.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>Henry Watterson is a former Congressman and journalist from Kentucky. He could help keep the south in line at a time when several states are at risk of bolting to the Populists. His journalism background could also help him communicate with the public.</p><p>It should be noted that Watterson was also a Confederate soldier. If he is nominated, Republicans will surely wave the bloody shirt against Cleveland.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 280,
        "fields": {
            "first_name": "Horace",
            "last_name": "Boies",
            "election": 27,
            "party": "Democrat",
            "state": "Iowa",
            "priority": 11,
            "description": "''",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1892/boies.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>Horace Boies is the Governor of Iowa, a state that was expected to go for Harrison but could be in play if Boies is added to the ticket. Boies is a strong supporter of low tariffs, an issue that the campaign will be fought on.</p><p>For better or for worse, Boies would appeal greatly to the western factions of the party, due to his strong support of free silver, something Cleveland will have to address.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 281,
        "fields": {
            "first_name": "James",
            "last_name": "Field",
            "election": 27,
            "party": "Populist",
            "state": "Virginia",
            "priority": 12,
            "description": "''",
            "color_hex": "#00C100",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1892/field.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>James Field is a Populist figure from Virginia, previously serving as the state's Attorney General many years prior. As a former Confederate General, Field would help Weaver compete in the south.</p><p>However, Field has been out of elected politics for quite some time, and it is unknown if he will have the vigor to aggressively campaign.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 282,
        "fields": {
            "first_name": "Thomas",
            "last_name": "Watson",
            "election": 27,
            "party": "Democrat",
            "state": "Georgia",
            "priority": 13,
            "description": "''",
            "color_hex": "#00C100",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1892/watson.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>Thomas Watson is a sitting Congressman from Georgia, elected on the Democratic ticket. As a running mate, Watson would hopefully give the Populists a strong chance at winning multiple states.</p><p>It should be noted that Watson does have some views on voting rights that would be controversial in the South, but overall he should be a net benefit in this region.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 283,
        "fields": {
            "first_name": "Edward",
            "last_name": "Bellamy",
            "election": 27,
            "party": "Populist",
            "state": "Massachusetts",
            "priority": 14,
            "description": "''",
            "color_hex": "#00C100",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1892/bellamy.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>Edward Bellamy is an author from Massachusetts and has labored for the Populist cause for some time. His writing skills could absolutely be a benefit to the campaign.</p><p>Many of Bellamy's views are radical and outright socialistic in nature, something which the party's opponents will take advantage of if not handled carefully.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 420,
        "fields": {
            "first_name": "Ronald",
            "last_name": "Reagan",
            "election": 28,
            "party": "Republican",
            "state": "California",
            "priority": 1,
            "description": "<p>Returning to the presidential stage after a nail-biter defeat to Gerald Ford in the 1976 Republican primaries, Ronald Reagan overcame a formidable field to seize the nomination this year. With Jimmy Carter infuriating liberal Democrats and Republican hardliners alike, the ground seems fertile for the kind of conservative revolution Reagan's ideological heirs have always dreamed of.</p><p>But the California Governor faces serious doubts about his ability to lead, with loose lips and a gaffe-prone campaign leading many to believe he's just a dim Hollywood actor after all.",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1980/RglZ4X5.jpeg",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1980 election!</h3><p>With your victory, you have ushered in a new era of American politics, realigning the country around your conservative principles and shattering the old Democratic coalition. For the first time since the 1920's, the dominant party is the GOP. Now your job is to make it last.</p><p>On the domestic front, your top priority will be getting the country out of the recession. Whether your massive tax and spending cuts will make the difference is unclear. The global situation is even more tenuous. You face a resurgent Soviet threat in Eastern Europe and the Middle East, and of course, the 52 American hostages still remaining in Iran. Will they still be there when you take the Oath of Office?</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the 1980 election.</h3><p>After such a euphoric convention, this loss is a devastating one for the conservative movement to take. The finger-pointing is sure to drag on for months, perhaps years. With double-digit inflation and Americans languishing in Iran, everyone thought you were a sure thing.</p><p>At your advanced age, this is an end to a long and unsuccessful entry into politics. With your mixed record as California governor, Gerald Ford's chief critic before his defeat in 1976, and now the man who lost to Jimmy Carter, your legacy is likely to be nil to all but the most ardent <em>National Review</em> readers. Perhaps you can go back to Hollywood?</p>",
            "no_electoral_majority_message": "<h3>Wow! No candidate holds a majority in the electoral college.</h3><p>Anderson's third party candidacy has succeeded beyond his own supporters' wildest expectations. What happens next is anyone's guess.</p><p>Anderson does not hold enough of an electoral bloc in Congress to become president himself, but will the institution which Carter has routinely denigrated for four years elevate him for another term? Or will the Democratic majority elect a radical right-winger? Either way, get used to the phrase “President Tip O’Neill.”</p>",
            "description_as_running_mate": null,
            "candidate_score": 0.666,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 421,
        "fields": {
            "first_name": "Jimmy",
            "last_name": "Carter",
            "election": 28,
            "party": "Democrat",
            "state": "Georgia",
            "priority": 2,
            "description": "<p>It seems like a lifetime ago when Jimmy Carter entered the White House with his approval rating in the stratosphere. After Watergate and Vietnam, Americans were ready for an end to the divisions and national traumas of the last decade, but all they got was more of the same. Plagued by economic downturns and a Cold War turning hot, Carter's reelection prospects look bleak.</p><p>A brutal intra-party fight has hardly helped the Democrats' odds this November. Ted Kennedy's campaign may have gone down in flames, but he remains an icon to millions of voters Jimmy Carter must win over if he is to have any hope of staying in the White House another four years.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1980/tCFbFDa.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1980 election!</h3><p>Your reelection appeared hopeless for most of the campaign, but it appears enough voters felt they were better off with the devil they know.</p><p>Of course, now you have to actually act on the ambitious domestic programs you promised to alleviate the ongoing recession. That will be easier said than done with a Congress tilting heavily to the right.</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the 1980 election.</h3><p>In 1976 you promised to never tell a lie, so you can't say it doesn't hurt. But after the crisis of confidence this nation has suffered in the 1970s, it's not surprising that you have become the fifth straight president who failed to serve two full terms.</p><p>Reagan's victory appears to be a realigning moment for the two major parties, both of which are now lurching rightward. In the meantime, you'll have to busy yourself with ongoing hostage negotiations before you leave office. After that, who knows? You'll probably just return to Plains and open a stuffy library.</p>",
            "no_electoral_majority_message": "<h3>Oh no! No candidate holds a majority in the electoral college.</h3><p>You had been dreading this outcome all along. It seems Anderson was a far greater force to be reckoned with than anyone thought.</p><p>After you've alienated so many of the same congressional liberals now flocking to Anderson, it seems unlikely you'll be able to pull through. But who knows? You've made it this far...</p>",
            "description_as_running_mate": null,
            "candidate_score": 0.7,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 422,
        "fields": {
            "first_name": "John",
            "last_name": "Anderson",
            "election": 28,
            "party": "National Unity Party",
            "state": "Illinois",
            "priority": 3,
            "description": "<p>Illinois Congressman John Anderson runs as a third-party candidate, hoping to cobble together enough Kennedy Democrats and moderate Republicans to break through the noise in November. While he is still an unknown to many, if Anderson's polls remain high—some surveys have him above 30%—his record in the House will surely be called into question.</p><p>Anderson's goal of winning outright is unrealistic, if not impossible. He will have to deflect accusations of acting as a \"spoiler\" for Reagan and the Republicans, or Carter and the Democrats, depending on who's talking. But there is an outside shot that Anderson may deadlock the race and throw it to the House, in which case, all bets are off.</p>",
            "color_hex": "#8c8c88",
            "secondary_color_hex": "#A4A4A4",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1980/tQsvbkI.png",
            "electoral_victory_message": "<h3>Wow! You have won the 1968 election in a shocker!</h3><p>Dixie forever! Even with the Long Hot Summer of 1967, nobody guessed that you could do well enough in the Northern states to win the election outright. You have instantly become most polarizing President-elect since Abraham Lincoln.</p>",
            "electoral_loss_message": "<h3>Sorry, you did not prevent an electoral college majority.</h3><p>You put in a good effort, but your dream of brokering an end to desegregation will not come to fruition in 1968. No winning candidate will negotiate that point with you unless they absolutely have no choice.</p><p>The best you can do for now is continue to sound the call for a return to sanity in American politics. Perhaps if the riots and discord continue, you will have a better chance of making your voice heard in 1972.</p>",
            "no_electoral_majority_message": "<h3>Congratulations! You have deadlocked the electoral college with your votes in the South.</h3><p>In a close election, your electoral votes in the South have prevented either candidate from winning a majority. Get ready to put the squeeze on Humphrey and Nixon.</p><p>Of course, you still have to deal with the possibility that Humphrey and Nixon dislike you so much that they will simply strike a deal with each other. Whatever happens, it's sure to be interesting.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 423,
        "fields": {
            "first_name": "George",
            "last_name": "Bush",
            "election": 28,
            "party": "Republican",
            "state": "Texas",
            "priority": 29,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1980/DXKLmep.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>George Bush is the former CIA Director and Ambassador to China. His years of experience in Republican politics paid off with his 1980 presidential campaign. Bush's upset victory in Iowa forced Reagan to take the Bonesman seriously and reckon with this Ivy League WASP's unique appeal to black voters and liberal Republicans.</p><p>That same support from minorities and internationalists is now jeopardizing Bush's vice presidential bid, with Jesse Helms threatening to walk out of the Republican convention if Reagan were to select Bush.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 424,
        "fields": {
            "first_name": "Gerald",
            "last_name": "Ford",
            "election": 28,
            "party": "Republican",
            "state": "Michigan",
            "priority": 30,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1980/K6s6DqW.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Gerald Ford is the former President of the United States and the man who beat Ronald Reagan four years ago. It would be unprecedented for Ford to be tapped as Reagan's running mate for those same reasons. But the former president has been making the rounds on the three networks, selling himself as a \"co-president,\" who would handle foreign policy while Reagan sat at the kids table.</p><p>It is an open question whether that would be an asset for the ticket or not.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 425,
        "fields": {
            "first_name": "Jack",
            "last_name": "Kemp",
            "election": 28,
            "party": "Republican",
            "state": "New York",
            "priority": 31,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1980/dsPwOhe.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Jack Kemp is a Republican Congressman from New York and former NFL player. With his good looks and telegenic appeal, Kemp openly draws comparisons to John F. Kennedy. But his staunch supply-side economic views have led some moderates in the Republican Party to believe Kemp is more of a radical than he lets on.</p><p>Of course, that unshakeable conservative ideology could work to Reagan's favor in certain regions of the country. It would certainly end any outlandish talk of a protest bid from the radical right faction, but were they ever going to go through with that anyway?</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 426,
        "fields": {
            "first_name": "Howard",
            "last_name": "Baker",
            "election": 28,
            "party": "Republican",
            "state": "Tennessee",
            "priority": 32,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1980/G4jFvB6.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Howard Baker is a Republican Senator from Tennessee. The son-in-law of Everett Dirksen, Baker endeared himself to the GOP Old Guard with his tough questioning of Nixon administration officials during the Watergate hearings. A proud moderate, Baker would boost Reagan's odds in New England, but could rock the boat with ultra-conservatives like Dan Crane and Jesse Helms.</p><p>Gerald Ford nearly selected Baker as his own running mate in 1976, until Baker revealed to the president that his wife, Joy, was a recovering alcoholic. Ford chose Bob Dole instead and lost.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 427,
        "fields": {
            "first_name": "Walter",
            "last_name": "Mondale",
            "election": 28,
            "party": "Democrat",
            "state": "Minnesota",
            "priority": 33,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1980/WHviFae.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Walter Mondale is Vice President of the United States and a former Senator from Minnesota. A strong ally of liberal icon Hubert Humphrey, Mondale is a classical New Dealer, supporting expensive social welfare legislation, even when it clashes with Jimmy Carter's own beliefs.</p><p>Because of these disagreements, Mondale has had doubts about remaining on the ticket this year. But after the challenge from Kennedy, it would be unwise for the president to sever his closest tie to the liberal wing of the party before the election.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 428,
        "fields": {
            "first_name": "Jerry",
            "last_name": "Brown",
            "election": 28,
            "party": "Democrat",
            "state": "California",
            "priority": 34,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1980/2mPlJhe.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Jerry Brown is the Governor of California and a two-time presidential candidate. While his long-shot bid this year came to an end with a disastrous television spot directed by Francis Ford Coppola, Brown still holds some sway over the party. His support for tax cuts, a defense build-up, and harsh immigration restrictions would represent a hard pivot to the right for Carter, if Brown is selected.</p><p>Of course, Brown's roots in California could open up the Golden State as a key battleground. It is currently thought to be non-competitive because of Reagan's popularity there, but perhaps Brown's oddball nature could win them over to the Democratic camp?</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 429,
        "fields": {
            "first_name": "Edmund",
            "last_name": "Muskie",
            "election": 28,
            "party": "Democrat",
            "state": "Maine",
            "priority": 35,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1980/9sCSbzB.jpeg",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Ed Muskie is Secretary of State and a former presidential candidate. In 1976, Muskie was strongly considered as Carter's running mate, so it is not entirely surprising that the president is ruminating on selecting him four years later. The Secretary has certainly received bipartisan plaudits for his handling of the Iranian hostage crisis and the Soviet invasion of Afghanistan</p><p>Of course, if Muskie were to be selected, he would be forced to resign and would face withering partisan criticism over whether his couple months at Foggy Bottom were just a stunt to raise his profile after his disastrous presidential bid in 1972.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 430,
        "fields": {
            "first_name": "Patrick",
            "last_name": "Lucey",
            "election": 28,
            "party": "Democrat",
            "state": "Wisconsin",
            "priority": 37,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1980/dxSinUI.jpeg",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Pat Lucey is the U.S. Ambassador to Mexico and a popular former Governor of Wisconsin. A registered Democrat, Lucey endorsed Ted Kennedy's bid against Jimmy Carter this year. A Catholic from a must-win state for the Carter campaign, Lucey's selection would strengthen Anderson's hold on disaffected liberal Democrats, but risk the \"spoiler\" issue becoming a major theme.</p><p>Then again, surveys indicate Lucey's star has fallen inside the state of Wisconsin due to his liberal policies, so there are some questions over just how much appeal he really has to Democrats.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 431,
        "fields": {
            "first_name": "Barbara",
            "last_name": "Jordan",
            "election": 28,
            "party": "Democrat",
            "state": "Texas",
            "priority": 38,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1980/G4SiPPh.jpeg",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Barbara Jordan is a former Democratic Congresswoman from Texas. Best known for her stirring keynote address at the 1976 DNC and her opening remarks during the Watergate impeachment hearings, Jordan is a liberal icon, even if her actual political beliefs are closer to the center.</p><p>Jordan was forced to step down from Congress in 1978 due to declining health, which could become an issue were she to be selected as Anderson's running mate. Additionally, she is a lesbian.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 432,
        "fields": {
            "first_name": "Walter",
            "last_name": "Cronkite",
            "election": 28,
            "party": "Independent",
            "state": "Missouri",
            "priority": 39,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1980/BPsb08v.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Walter Cronkite is the most trusted man in America. He has served as lead anchorman for <em>CBS Evening News</em> since 1962, and has reported on events such as the Kennedy assassination, the Vietnam War, the Apollo 11 Moon mission, and most recently, the hostage crisis in Iran.</p><p>On paper, Cronkite seems like a golden ticket for the Anderson campaign. Even stranger, Cronkite is reportedly ecstatic about the possibility of being considered, and would agree to join the ticket in a heartbeat. But some of the iconic anchorman's own views hardly represent the middle Americans his broadcasts appeal to most.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 433,
        "fields": {
            "first_name": "Ed",
            "last_name": "Clark/Others",
            "election": 28,
            "party": "Libertarian",
            "state": "California",
            "priority": 1,
            "description": "Candidate description here.",
            "color_hex": "#FFFF00",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 440,
        "fields": {
            "first_name": "Benjamin",
            "last_name": "Harrison",
            "election": 29,
            "party": "Republican",
            "state": "Indiana",
            "priority": 1,
            "description": "<p>Grandson of President William Henry Harrison, Benjamin Harrison seems almost pre-ordained to become President. The refusal of James G. Blaine to seek the nomination at the Republican National Convention has resulted in Harrison's nomination on the eighth ballot.</p><p>A key advantage he has in the upcoming campaign is that he is running against Grover Cleveland. A key shortcoming, however, is also that he is running against Grover Cleveland. This election is dominated by the tariff issue, and the ethnic vote will be hotly contested as a result.</p>",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1888/harrison.jpg",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1888 election!</h3><p>Well done! Cleveland was a strong opponent, but you have ran a fantastic campaign over the past several months. You have proven to the nation that the election of 1884 was a fluke, and that the Republican Party is still the natural party of governance. Now it's up to you to restore a sensible tariff policy, and maybe even pursue the limited coinage of silver.</p><p>Should you perform anywhere near as well during your Presidency as you have over the past four months, you should be in prime position to win a second term and cement yourself in the history books. Will the Silver Democrats take control now that Cleveland is out of the picture? Who knows? Whatever happens, best of luck!</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the 1888 election.</h3><p>Some thought Cleveland to be vulnerable, but he was a skilled opponent, and it was simply not to be this time. He has proven that his 1884 victory was more than a fluke — it was a real mandate for lasting Democratic leadership.</p><p>So where does this leave you? It's hard to say. You put up a strong showing, and you remain popular within the Republican Party, so it's entirely possible that you could make another go at it sometime in the future. But that's not guaranteed. It's not even guaranteed that the same faction of the Republican Party will be in power in 1892, after two successive losses. Whatever you do end up doing, good luck!</p>",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 441,
        "fields": {
            "first_name": "Grover",
            "last_name": "Cleveland",
            "election": 29,
            "party": "Democratic",
            "state": "New York",
            "priority": 2,
            "description": "<p>There are times when Grover Cleveland seems like a one-man army. In 1884, he upset the postbellum order, seizing the presidency as a reformist and a Bourbon Democrat. He has achieved mixed results. His liberal use of the veto, especially for Civil War pensions and the Texas Seed Bill, has frustrated some. Elsewhere, he is a committed sound money man and a foreign policy non-interventionist.</p><p>The issue dominating this election is tariff policy. Cleveland is an aggressive opponent of tariffs, dedicating his December 1887 State of the Union written address entirely to tariff reform. This comes with upsides and downsides, especially considering the ethnic dimension of this issue.",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1888/cleveland.jpg",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1888 election!</h3><p>Most impressive! It was a little iffy there for a bit, but you have pulled through to become the first two-term Democrat since Andrew Jackson. You have proven to the nation that your 1884 victory was more than just a fluke — it was a real mandate for lasting Democratic leadership.</p><p>What's on the plate for your second term? Hopefully you can keep a lid on the Congress's wasteful spending, and continue your crusade for lower tariffs. If all goes well, you can pass the torch to another Bourbon Democrat in 1892 — although it probably won't be poor Allen Thurman. But for now, forget all that. Sit back in the White House with Frances and relax. You've earned it.</p>",
            "electoral_loss_message": "<h3>Sorry, you have lost the 1888 election.</h3><p>This comes as a surprise to few. Harrison was a strong candidate, and his campaign was expertly managed. It seems like your fluke victory in 1884 was just that — a fluke. Harrison will no doubt try to hike up those tariffs, and maybe even pursue a bimetallist monetary policy.</p><p>So where does this leave you? It's hard to say. At 51 years old, you are the youngest ex-president in American history. You settle nicely into private life and prepare to start a family. But unbeknownst to you, as you prepare to leave the White House for the last time, your wife Frances tells a servant, “We are coming back just four years from today.”</p>",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 442,
        "fields": {
            "first_name": "Clinton B.",
            "last_name": "Fisk/Others",
            "election": 29,
            "party": "Various",
            "state": "New Jersey",
            "priority": 3,
            "description": "<p>Prohibition candidate. His views aren't mainstream. Yet.</p>",
            "color_hex": "#00C100",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": null,
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 443,
        "fields": {
            "first_name": "Levi P.",
            "last_name": "Morton",
            "election": 29,
            "party": "Republican",
            "state": "New York",
            "priority": 20,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1888/morton.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Levi P. Morton is a former Congressman and ambassador to France. He declined overtures from James Garfield to serve as his running mate in 1880 on the advice of political ally Roscoe Conkling. This time, he is willing to accept the position. He is supported by Stalwart Tom Platt and the rest of the New York delegation.</p><p>He could come in handy in New York, the largest state in the Union. Harrison's electoral math becomes very difficult without New York in his column.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 444,
        "fields": {
            "first_name": "William Walter",
            "last_name": "Phelps",
            "election": 29,
            "party": "Republican",
            "state": "New Jersey",
            "priority": 22,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1888/phelps.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>William Walter Phelps is a Congressman from New Jersey, and the preferred choice of James G. Blaine. However, the New York delegation is flatly refusing to consider him.</p><p>If Harrison cared strongly about it, he could probably intervene on Phelps' behalf and weasel him onto the ticket. He may come in handy in New Jersey, another major swing state, although that is not nearly as crucial as New York.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 445,
        "fields": {
            "first_name": "Allen G.",
            "last_name": "Thurman",
            "election": 29,
            "party": "Democrat",
            "state": "Ohio",
            "priority": 24,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1888/thurman.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>In 1885, Vice President Thomas Hendricks died in office. Since there is no procedure to fill a vacancy in the Vice Presidency (yet), the office has remained empty since then. This vacancy could be potentially filled by Allen Thurman.</p><p>On one hand, Thurman is a true old school Democrat, and could help placate those skeptical of Cleveland's liberalism. His extensive history of elected office in Ohio also may come in handy, since Ohio is a crucial swing state in any election. On the other hand, he is a retired, elderly politician who may be unable to campaign very aggressively or dynamically.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 446,
        "fields": {
            "first_name": "Isaac P.",
            "last_name": "Gray",
            "election": 29,
            "party": "Democrat",
            "state": "Indiana",
            "priority": 25,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1888/gray.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Another possibility for Vice President is Isaac P. Gray. Not only was he a Union cavalry commander in the Civil War, but he even pushed the hated postwar amendments through the Indiana Senate as a state senator. He switched to the Democratic Party in 1876 over the Grant administration's rampant corruption. He has since had a career in Democratic politics, serving as Governor of Indiana.</p><p>There is a chance that his selection might not go over well with the convention because of his past actions as a Republican. However, he could make for an unorthodox presence on the campaign trail, and maybe even woo disaffected Republicans away from Harrison. Picking him would basically be a giant gamble.",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 450,
        "fields": {
            "first_name": "Andrew",
            "last_name": "Jackson",
            "election": 30,
            "party": "Jacksonian",
            "state": "Tennessee",
            "priority": 1,
            "description": "<p>Jackson has been the frontrunner for the presidency since his controversial loss in the 1824 election – a result he and his partisans blame on a <q>corrupt bargain</q> between Adams and fourth-place nominee Henry Clay. His position as a man of the people appeals most strongly to the South and West.</p><p>Jackson’s military career will be a double-edged sword during the campaign. His heroism in the War of 1812 cannot be denied, but neither can his ferocious temper and savagery towards Native Americans. The Adams campaign will waste no time branding him an unsophisticated brute.</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1828/006DPIs.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1828 election.</h3><p>Your election had been practically assured by the lethargy of Adams' forces, but this is still a tremendous victory.</p><p>You have thus far kept your priorities close to your chest, but the issues of nullification and the frontier will soon be on your docket. For now, though, content yourself with a raucous party at the Executive Mansion and hope that the era of political mudslinging is now through.</p>",
            "electoral_loss_message": "<h3>Sorry. You have lost the 1828 election.</h3><p>What? Adams had been counted out since you were first nominated three years ago. In the interim, a series of blunders by your campaign has contributed to a colossal upset.</p><p>Adams and his puppetmaster, Henry Clay, will likely take this victory as a mandate for the American System and a return to the Era of Good Feelings. The president will likely be resisted in his attempts to bring an end to partisanship by your allies Calhoun and Van Buren. As for you, your poor health likely means a permanent return to the Hermitage.</p>",
            "no_electoral_majority_message": "<h3>Wow. No candidate has achieved a majority in the Electoral College!</h3><p>This is a most unusual situation. The administration's supporters have outperformed in the congressional elections, meaning his election is prohibitively likely, but your supporters are determined to stop history from repeating itself. No matter what happens, this does not bode well for the future of democracy.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 451,
        "fields": {
            "first_name": "John Quincy",
            "last_name": "Adams",
            "election": 30,
            "party": "National Republican",
            "state": "Massachusetts",
            "priority": 2,
            "description": "<p>Adams seeks re-election after winning the presidency in an 1825 contingent election. His appointment of runner-up Henry Clay as Secretary of State and failure to enact his domestic program gave way to allegations of cronyism and weakness that have dogged him for his entire term.</p><p>Adams boasts a long resume and perhaps the most fearsome intellect in America, but his reputation seems to be hurting him more than anything else this year. The president’s previous support of the Federalist Party and famous last name help him in New England, but his perceived elitism will do him little good in Western battlegrounds.</p>",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1828/bDx5xIb.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1828 election.</h3><p>Not even you expected this outcome. Your allies have gained in Congress, and Jackson's are stunned into submission, meaning you will have plenty of leverage to pass Clay's ambitious domestic program into law.</p><p>You, however, are more interested in eliminating the scourge of partisanship from public life. Good luck restoring the honor of the office over the next four years!</p>",
            "electoral_loss_message": "<h3>Sorry. You have lost the 1828 election</h3><p>This was the result most Americans expected. Jackson has swept you out of Washington, and promises to uproot the American System.</p><p>Distraught though you are, you are looking forward to the prospect of a lengthy retirement. A biography of your father is a particular passion project that is likely to come out of this defeat, so long as you resist the temptation to re-enter public life.</p>",
            "no_electoral_majority_message": "<h3>Wow. No candidate has achieved a majority in the Electoral College</h3><p>This is a most unusual situation. The administration's supporters have outperformed in the congressional elections, meaning your election is prohibitively likely, but Jackson's supporters are determined to stop history from repeating itself. No matter what happens, this does not bode well for the future of democracy.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 452,
        "fields": {
            "first_name": "John C.",
            "last_name": "Calhoun",
            "election": 30,
            "party": "Independent",
            "state": "South Carolina",
            "priority": 5,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1828/OW0vpvS.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>John Calhoun is the incumbent vice president, elected by a landslide margin in the electoral college four years ago while the House bickered over the next president. Expecting Jackson to retire after one term, he has already agreed to join forces in hopes of advancing his own presidential ambitions.</p><p>A staunch nationalist in the Monroe cabinet, Calhoun has since rejected the American System and become a fierce critic of protective tariffs, a change of view that will limit his appeal outside of the Deep South. Nonetheless, he is the preferred candidate of Martin Van Buren.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 453,
        "fields": {
            "first_name": "Richard",
            "last_name": "Rush",
            "election": 30,
            "party": "Federalist",
            "state": "Pennsylvania",
            "priority": 7,
            "description": "'",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#F4E282",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1828/QaLlzwj.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>With John Calhoun joining the opposition effort and Henry Clay refusing the president’s advances, Treasury Secretary Richard Rush is the only member of the cabinet willing to join the <q>Adams party’s</q> ticket.</p><p>Rush is a Pennsylvanian, but the difference he’ll make in that state is negligible at best. A ticket of two Northerners is considered tantamount to political suicide, but Adams appears to have little interest in winning the election anyway.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 460,
        "fields": {
            "first_name": "Lyndon B.",
            "last_name": "Johnson",
            "election": 31,
            "party": "Democrat",
            "state": "Texas",
            "priority": 2,
            "description": "<p>Lyndon Baines Johnson has been President of the United States since that tragic afternoon in Dallas, 1963. In the months since then, LBJ has hit the ground running on issues ranging from tax reform to civil rights as his Great Society comes to fruition. \n</p><p>However, not all is well in America. Disorder in the streets, disillusionment about the status-quo, and a ballooning problem in Vietnam has given President Johnson issues, even inside his own party. Still, with Republicans poised to nominate the unorthodox, controversial, and ultra-conservative Barry Goldwater, Johnson remains a heavyweight favorite this election year.\n\n</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1964/sxSKXh2.jpeg",
            "electoral_victory_message": "<h3>Congratulations! You have won the 2016 election.</h3><p>In spite of a hard-fought challenge from Donald Trump, you have become the first woman elected to serve as President.</p><p>On the political front, it is unclear how much of your agenda you will be able to push forward with the current Congress. Hopefully your victory has helped Democrats further down the ballot. Start packing and prepare to move back into the White House!</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 2016 election.</h3><p>Many of your supporters are despondent that you have faltered to the likes of Donald Trump. Many in the left wing of the party are furious that you pushed their candidate aside, only to lose. Time will tell how Trump operates as President. As for you, a long and sometimes ambiguous political career seems to be coming to its end.</p>",
            "no_electoral_majority_message": "<h3>Sorry! You have lost the 2016 election.</h3><p>No candidate secured a majority in the Electoral College. However, the Republicans won a majority in Congress and will elevate Trump to the Presidency. Time will tell how things go in that regard. As for you, a long and sometimes ambiguous political career seems to be coming to its end.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 461,
        "fields": {
            "first_name": "Barry ",
            "last_name": "Goldwater",
            "election": 31,
            "party": "Republican",
            "state": "Arizona",
            "priority": 1,
            "description": "<p>Barry Morris Goldwater is a prototypical son of the West and the reluctant Republican nominee for President in 1964. His rugged individualism, John Wayne-esque image, and capital-C Conservatism help cultivate a careful facade which has allowed Goldwater to overrun the GOP establishment during his party's primary.</p><p>Senator Goldwater is the evident underdog against Johnson, and his unwaveringly blunt statements on issues from Vietnam to civil rights have not helped his case, especially with other Republican stars like Rockefeller and Romney not yet supporting his campaign. Still, Goldwater has a loyal army and a growing movement. He only hopes to avoid total embarrassment in November.\n</p>",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1964/H3hPyJF.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 2016 election.</h3><p>In spite of a hard-fought challenge from Hillary Clinton, you have shocked the world with your election victory.</p><p>On the political front, you have the bully pulpit in your favor, but support in Congress in uncertain. Will you govern as a more traditional conservative, or will you make a break from orthodoxy?</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 2016 election.</h3><p>Many of your supporters are despondent that you have faltered to the likes of Hillary Clinton. Republicans in general believe this was a very winnable election, and are enraged that you came in to blow it. Luckily, there are any number of ways for you to take advantage of your newfound exposure. One rumor even has you founding a television station to profit from the aggrieved sensibilities of your followers. The future is in your hands.</p>",
            "no_electoral_majority_message": "<h3>Wow! You have pulled out 2016 election.</h3><p>No candidate secured a majority in the Electoral College. However, the Republicans won a majority in Congress and will elevate you to the Presidency. Time will tell how things go in that regard. Any mutual affection between you and Congress is predicted to be short-lived, but you've pulled off a number of surprises to get this far.</p>",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 462,
        "fields": {
            "first_name": "Unpledged",
            "last_name": "Electors/Others",
            "election": 31,
            "party": "Independent",
            "state": "Alabama",
            "priority": 3,
            "description": "'",
            "color_hex": "#FFFF00",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 463,
        "fields": {
            "first_name": "William",
            "last_name": "Miller",
            "election": 31,
            "party": "Republican",
            "state": "New York",
            "priority": 5,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1964/GAFLoej.jpeg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>William Edward Miller is a New York Congressman and the current Chairman of the Republican National Committee. A loyal conservative who happens to hail from Goldwater's enemy territory on the Eastern seaboard, party strategists believe that Miller's geographic balance and Catholic background will make him an adequate running-mate.\n</p><p>Of course, Congressman Miller has zero name recognition on the national scene, and most believe he would only be poached for the ticket as Goldwater's friend, or as the last possible choice should everyone else refuse.\n</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 464,
        "fields": {
            "first_name": "Gerald ",
            "last_name": "Ford",
            "election": 31,
            "party": "Republican",
            "state": "Michigan",
            "priority": 6,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1964/EI7H4fw.jpeg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Gerald R. Ford Jr. is the ever-reliable Congressman from Michigan's fifth, and the Chairman of the House Republican Conference. Ford is a consistent conservative who nonetheless has maintained strong ties with colleagues across the political spectrum, including Michigan governor George Romney, who is still holding out against Goldwater.\n</p><p>A college football star, Ford would certainly add a sorely needed new energy to the GOP ticket that may amount to a second wind for the nominee. Unfortunately, Ford has low name recognition, and he is hesitant to put his career on the line for Barry Goldwater.\n\n</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 465,
        "fields": {
            "first_name": "Walter",
            "last_name": "Judd",
            "election": 31,
            "party": "Republican",
            "state": "Minnesota",
            "priority": 7,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1964/Uh9aEMu.jpeg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Dr. Walter Judd is the esteemed, and recently defeated, Republican Congressman from Minnesota's fifth district, who is many of the campaign staff's top choice for the position of running-mate. As conservative as he is consistent, Judd has been at the forefront of America's battle against communism since his time in Nationalist China as a young man, and he would hopefully ease fears that Goldwater is trigger happy. \n</p><p>Congressman Judd is a great favorite of General Eisenhower, still bitter about the nominating process, and his nomination would likely help bring together a divided party who barely stand a chance against President Johnson when united. </p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 466,
        "fields": {
            "first_name": "Jim",
            "last_name": "Rhodes",
            "election": 31,
            "party": "Republican",
            "state": "Ohio",
            "priority": 7,
            "description": "'",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1964/88XZaKz.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>James Allen Rhodes is the recently elected Governor of Ohio, and a late Goldwater backer at the Republican National Convention. Winning his 1962 campaign against an incumbent in a landslide, many feel that Rhodes could be key in holding Ohio, a state that no Republican candidate for President has won without.   \n</p><p>Governor Rhodes, despite his support for the Senator from Arizona at the convention, is reluctant to join what many consider a doomed ticket, especially as he seems to have high ambitions in his own right. His grounded approach to creating jobs and building infrastructure could help cool a campaign that finds itself dealing with matters of life and death more and more by the day.  </p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 467,
        "fields": {
            "first_name": "Hubert H.",
            "last_name": "Humphrey",
            "election": 31,
            "party": "Democrat",
            "state": "Minnesota",
            "priority": 9,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1964/vSFoObB.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Hubert Horatio Humphrey is a United States Senator from Minnesota and the preeminent liberal in America today. There are few politicians outside party leadership or the federal government with name recognition like Hubert Humphrey, with crowds cheering for every mention of his brave stand for civil rights at the 1948 Democratic convention, almost any group has strong feelings one way or the other for the \"Happy Warrior.\" \n</p><p>Humphrey has been the expected pick since Johnson first began making calls about his re-election in the days after Kennedy's assassination, and the Senator has more than put in the work for LBJ on the Civil Rights Act to justify his nomination for the President's old job.\n</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 468,
        "fields": {
            "first_name": "Eugene",
            "last_name": "McCarthy",
            "election": 31,
            "party": "Democrat",
            "state": "Minnesota",
            "priority": 10,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1964/UtS4ZSY.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Eugene Joseph McCarthy is the other Senator from Minnesota, and most certainly the least known of President Johnson's shortlist of running-mates. A quiet, dry, sagely Catholic who is better accustomed to poetry than the drinking and gambling of the President's clique, McCarthy has nonetheless made himself a useful foot soldier for Lyndon Johnson since entering the Senate in 1958. Four years ago, he gained fame by speaking for Stevenson at the 1960 Democratic convention.\n</p><p>Senator McCarthy is about as liberal as his senior colleague from Minnesota, but far softer spoken and dull in his execution of said beliefs. Many Southerners, including John Connally, view McCarthy as a favorable alternative to Hubert Humphrey, and Gene himself seems to believe he'll be getting the nod.\n\n</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 211,
        "fields": {
            "first_name": "Pat",
            "last_name": "Brown",
            "election": 31,
            "party": "Democrat",
            "state": "California",
            "priority": 11,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1964/1f9BFAn.png",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Edmund G. Brown Sr. is the incumbent Governor of California since 1959, the first since Franklin Roosevelt was in office. Fresh off his thumping win against Richard Nixon during the midterm elections, Brown is expected to have great sway over the happenings at the 1964 Democratic National Convention.\n</p><p>Brown is a bona fide liberal who has, to his own benefit and more often misfortune, taken brave stances on infrastructure, education, civil rights, and the death penalty to name only a few issues. In some respects, it is said that he has done in California what Johnson seeks to do nationally with the Great Society. Electorally, California is a hotbed for right wing activity, and some worry Goldwater may stand a chance there if Pat Brown isn't on the ticket.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 469,
        "fields": {
            "first_name": "Robert",
            "last_name": "McNamara",
            "election": 31,
            "party": "Republican",
            "state": "Michigan",
            "priority": 12,
            "description": "'",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1964/kRO8uOz.jpeg",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "<p>Robert Strange McNamara is the incumbent Secretary of Defense and, according to some, President Lyndon Johnson's personal choice for his running-mate. The Kennedy clan's eminent Republican ally has been tasked with running America's war machine as global tensions continue to shoot through the roof.\n</p><p>With the lingering failure of the Bay of Pigs, the growing conflict in Vietnam, and Barry Goldwater's candidacy, it is believed that McNamara could add further credibility to the President's ticket on foreign affairs. Others fear that he simply doesn't have what it takes to survive in politics.\n</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 470,
        "fields": {
            "first_name": "Dixie",
            "last_name": "Crat",
            "election": 31,
            "party": "Independent",
            "state": "Mississippi",
            "priority": 14,
            "description": "'",
            "color_hex": "#FFFF00",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/'",
            "electoral_victory_message": "'",
            "electoral_loss_message": "'",
            "no_electoral_majority_message": "'",
            "description_as_running_mate": "'",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 480,
        "fields": {
            "first_name": "Ulysses S.",
            "last_name": "Grant",
            "election": 32,
            "party": "Republican",
            "state": "Illinois",
            "priority": 1,
            "description": "<p>Ulysses S. Grant was elected in 1868 in an election defined by questions of reconstruction. Over his first term, Grant has fought fiercely to maintain federal protections for Black voters and to dismantle redeemer organizations like the Ku Klux. Yet his work on this front has been repeatedly waylaid by other issues, from an ill-considered plan to purchase Santo Domingo to a string of corruption scandals from within his administration.</p>\n\n<p>Now, Grant faces a loose coalition of frustrated former allies and ancient foes. Grant is held in high esteem by most, and he feels comfortable to run a traditional campaign while relying on the Republican machine. But the Liberal break does pose a real threat, and Grant must ask himself how much compromise he is willing to accept to secure re-election.</p>\n",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1872/SYkOmPj.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1896 election.</h3><p>In spite of a real scare from Mr. Bryan, you have done your part to preserve good order in the United States.</p><p>None of that changes the fact that the country is facing a depression with millions out of work. Are you the man to lead the nation back into greatness?</p><p>Your first order of business will be tariff increases to stimulate industry, as well as a new commitment to the gold standard.</p>",
            "electoral_loss_message": "<h3>Sorry! You have lost the 1896 election.</h3><p>The titans of American industry were counting on you to put down this nonsense idea of free silver, and to protect them from the other whims of the populist Democrats. Your defeat will go down as one of the most ignominous in the history of American politics.</p><p>Bryan's victory stings all the more because after the inept Cleveland Administration, this election shouldn't have been close. Needless to say, your political career is over.</p>",
            "no_electoral_majority_message": "<h3>Wow! You have won a true nail-biter.</h3><p>No candidate achieved a majority of the electoral votes, marking the first time this has happened since 1824. Fortunately for you, the majority of U.S. states have Republican controlled congressional delegations, and they will cast their votes for you accordingly.</p><p>The important thing is that you won. Go about implementing your agenda accordingly, and pay no attention to Democrats and agitators who call for 'compromise' and 'conciliation'.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 481,
        "fields": {
            "first_name": "Horace",
            "last_name": "Greeley",
            "election": 32,
            "party": "Liberal Republican",
            "state": "New York",
            "priority": 2,
            "description": "<p>Horace Greeley is the long-time owner of the New York Tribune, famous for his utopian patriotism through his nationally circulated editorials. Once a loyal Republican, Greeley has grown enamoured with a dream of reuniting North and South, credulously backing southern leaders who claim to have accepted civil rights. After years of enmity with Grant, Greeley has used his political savvy to take control of a reformist Republican splinter party expected to lead the charge against Grant this election. </p>\n\n<p>Democrats and Liberals have accepted that Greeley's run is unavoidable, but many rue their choice of candidate. Greeley still holds many Republican beliefs, including a disinterest in reform of tariff or civil service, and his long record of eccentric causes may also prove easy fodder for attack. Yet some Republicans still worry. If Greeley can reassure his base and make good use of Republican strife, he may still have a shot at victory. </p>\n",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1872/FVia9iM.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1896 election.</h3><p>\"The Great Commoner\" will soon be President of the United States! Nobody with your political views has ever sniffed the Presidency, let alone won it, and with that in mind your supporters are rioting frenziedly in the streets. The sweetest speech of all will be your victory speech tomorrow in Lincoln, Nebraska. Prepare to enact your reform agenda and most importantly the free coinage of silver.</p>",
            "electoral_loss_message": "<h3>Farewell. You have lost the 1872 election.</h3><p>Alas, it seems you were unable to overcome your scandals and President Grant's great popularity. You will pass on shortly after the election in the grip of grief, leaving your electoral votes scattered among a handful of candidates. Despite the many attacks you endured from Grant's allies, your death will cause many Republicans to mourn. You will be remembered as an eccentric abolishist, your last days forgotten.</p><p>Reconstruction and disorder will continue under Grant, though economic hardships and flagging northern interest will see it draw to a close in time. The reform movement you hijacked will live on in both parties, as Liberal Republicans return to Grant or join with the Democrats. Most of them will die believing your nomination is what led their party to run.</p>",
            "no_electoral_majority_message": "<h3>Sorry! You have lost in a squeaker.</h3><p>No candidate achieved a majority of the electoral votes, marking the first time this has happened since 1824. Unfortunately  for you, the majority of U.S. states have Republican controlled congressional delegations, and they will cast their votes for William McKinley.</p><p>Given the incredibly close nature of the election, you can certainly set your sights on a political comeback in 1900, if that is what you desire.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 482,
        "fields": {
            "first_name": "Charles",
            "last_name": "O'Conor",
            "election": 32,
            "party": "Straight-Out Democrat",
            "state": "New York",
            "priority": 3,
            "description": "<p>Hey, did you know this guy actually was senior counsel for Jefferson Davis? and Greeley paid for his bond, too. So everyone here except Grant really liked Jeff D is my point.</p>",
            "color_hex": "#FFFF00",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": null,
            "electoral_victory_message": "Congratulations!",
            "electoral_loss_message": "Better luck next time!",
            "no_electoral_majority_message": "Congratulations!",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 483,
        "fields": {
            "first_name": "Henry",
            "last_name": "Wilson",
            "election": 32,
            "party": "Republican",
            "state": "New Jersey",
            "priority": 20,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1872/WY5Jj7a.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Henry Wilson is the junior senator from Massachusetts. Beginning as an orphan and later a shoe maker, Wilson rose from poverty to become a Whig, and later, one of the Republican Party's first senators. A radical through his career, Wilson initially was pushed as a possible running mate in 1868, but was ultimately passed over for Schuyler Colfax. Now, many hope to see him reconsidered.</p><p>Wilson has many supporters across the country. He is a Radical, an able campaigner, a loyalist to Grant's agenda, and will help hold New England after Sumner's many denunciations of the President. In a party increasingly dominated by rings and bosses, Wilson's nomination will reassure workers that Grant remains a man of the people.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 484,
        "fields": {
            "first_name": "Schuyler",
            "last_name": "Colfax",
            "election": 32,
            "party": "Republican",
            "state": "Indiana",
            "priority": 21,
            "description": "n/a",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1872/ymehAGF.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Schuyler Colfax is the current Vice President of the United States. As Speaker of the House for much of the civil war, Colfax fought hard for the passage of the thirteenth and fourteenth amendments. Though a radical who fought against President Johnson, Colfax's initial selection over Benjamin Wade was in line with the goals of the 1868 convention - casting congressional reconstruction in a moderate light.</p><p>In the wake of the Liberal breakaway, this moderation has become a fright to many Radicals. Rumors abound that Colfax's true feelings lie with the turncoats, and he himself has been reluctant to accept a second term. President Grant's primary concern is sectional - as a fellow midwesterner, Colfax may bring less to the ticket than a Vice President from a different region.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 485,
        "fields": {
            "first_name": "Benjamin Gratz",
            "last_name": "Brown",
            "election": 32,
            "party": "Liberal Republican",
            "state": "Missouri",
            "priority": 24,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1872/SNPHO8V.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Benjamin Gratz Brown is the current governor of Missouri. A rare electoral winner among the Liberal Republicans, he and long-time rival Carl Schurz are the twin founders of the Liberal Republican movement both in Missouri and across the nation. During the Cincinnati convention, it was Benjamin Gratz Brown's unexpected endorsement which allowed for Greeley's nomination.</p>\n\n<p>Brown's importance to the Liberals make him an obvious choice for a campaign in need of legitimacy, and he has a long-standing appeal to the electorally crucial German minority. Yet his rivalry with Schurz has left him as controversial as Greeley himself, and his rumored abuse of alcohol may jeopardize Greeley's upstanding reputation.</p>\n",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 486,
        "fields": {
            "first_name": "George",
            "last_name": "Julian",
            "election": 32,
            "party": "Liberal Republican",
            "state": "Indiana",
            "priority": 25,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1872/25rivH9.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>George Washington Julian is a former congressman from Indiana. His career is typical of Liberal Republican leadership; after spending decades as an unabashed radical -- including a previous vice presidential campaign under the Free Soil Party -- Julian was forced out by Oliver Morton's state machine and moderated on amnesty shortly after.</p>\n\n<p>Julian provides a satisfying alternative to the controversial B. Gratz Brown, a proper Liberal Republican from a key state willing to stand on your ticket. His time in Congress also proves a sincere commitment to land and tariff reform. Yet that same commitment drove Greeley to oppose his renomination in 1868, and places the two at a distance now. Even beyond this, it remains to be seen if the South can accept a vice president who once called for Lee and Davis to hang.</p>\n",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 487,
        "fields": {
            "first_name": "Cassius",
            "last_name": "Clay",
            "election": 32,
            "party": "Liberal Republican",
            "state": "Illinois",
            "priority": 26,
            "description": "n/a",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1872/piM8HLL.png",
            "electoral_victory_message": "n/a",
            "electoral_loss_message": "n/a",
            "no_electoral_majority_message": "n/a",
            "description_as_running_mate": "<p>Cassius Clay is a founding hero to the Republican Party. Born to a famous family of southern slaveholders, Clay chose instead to fight for abolition, publishing an anti-slavery newspaper and later founding the Republican Party in Kentucky. In 1860, he nearly became Lincoln's vice president - instead, he supported Lincoln as a diplomat and soldier. Yet as radicalism swept the nation, Clay found himself increasingly out of step. Clay now sees himself as fighting despotism by advocating 'universal amnesty'. </p>\n\n<p>Though Clay is a towering figure, his nomination would cause much uproar. Clay is a Greeleyite and a protectionist, and his nomination would only further alienate those slighted by the events in Cincinnati. But like Greeley, Clay is committed above all else to winning over Southern hearts.</p>\n",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 315,
        "fields": {
            "first_name": "Grover",
            "last_name": "Cleveland",
            "election": 33,
            "party": "Democratic",
            "state": "New York",
            "priority": 1,
            "description": "<p>Grover Cleveland is the newly-elected Governor of New York and former mayor of Buffalo. A committed reformer and enemy of Tammany Hall, he has made a name for himself after being elected governor of the largest state in the country by historic margins. Other than reform, Cleveland proves himself to be neutral on all the other dangerous issues, with no record of rebellion, no embarrassments from Reconstruction, and no thoughts on tariffs. Eight years after the hotly-contested 1876 election, Democrats need a candidate they know can win, and with Tilden out of the picture, Cleveland is that man.</p><p>Cleveland will have to unite the Democratic Party around his candidacy, and appeal to disaffected Independent Republicans, third-party voters, and ethnic Irish and Germans to be able to win.</p>",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1884/cleveland_candidate_image.png",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1884 Presidential Election.</h3><p>Fate has landed you in the White House, Governor Cleveland. As you prepare to resign the office of Governor of New York, flipping through the thousands of letters and telegraphs of congratulations, you think upon all that has brought you here. Perhaps it was Burchard's remarks, your personal integrity, or Blaine's own scandals. Either way, you are glad that this mud-slinging campaign is over. It has been a terrible one, for sure.</p><p>To your friends, Harold Frederic and Shan Bissell, you write: <q>Imagine a man standing in my place, with positively no ambition for a higher position than I now hold, and in constant apprehension that he may be called upon to assume burdens and duties the greatest and highest that a human being can take upon himself. I can not look upon the prospect of success in this campaign with any joy, but only with a very serious kind of awe. Is this right? I look upon the four years next to come as a dreadful self-inflicted penance for the good of my country. I can see no pleasure in it and no satisfaction, only a hope that I may be of service to my people.</q></p>",
            "electoral_loss_message": "<h3>Unfortunately, you have lost the 1884 Presidential Election.</h3><p>Even with the Mugwump revolt and the various trappings of the Blaine campaign in scandal, you have lost the election - perhaps the closest since 1876. Democrats cry out at election fraud, just like they did with Tilden, but you have already consigned yourself to the Governor's Mansion. Was it Halpin? Was it your other scandals? Either way, the nation has proved that it is not in the mood for your reforms, or your candidacy.</p><p>You will soon return, hopefully with some vigor, to your position as Governor of New York. The Mugwumps are disappointed, and will probably return to try and nominate Edmunds in four years' time. You are still a major political player, though - there is no telling if you cannot enter into the running again in 1888, though you will most likely again face the ire of Tammany. For now, though, the Democrats are once again denied of the White House.</p>",
            "no_electoral_majority_message": "<h3>The 1884 Presidential Election resulted in... A Tie!</h3><p>It appears as if, draped in the mantle of Tilden, you have done what he was able to do - force the Republicans into an uneasy spot. You have tied in electoral votes, that much is for sure. Democrat and Republican alike cry fraud, and perhaps that will decide the true winner of the election.</p><p>For now, you have at least reclaimed the standing of the Democratic Party as a party able to compete nationally. You might want to extract concessions from Blaine in order to confirm him as the winner, just like Tilden did in 1876, and return to your role as New York Governor. Or, you could whip your support amongst the Mugwumps to put you at the helm of the United States. Whatever you do, the next four years will be fiery and dramatic.</p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 316,
        "fields": {
            "first_name": "James",
            "last_name": "Blaine",
            "election": 33,
            "party": "Republican",
            "state": "Maine",
            "priority": 1,
            "description": "<p>James G. Blaine is President Arthur's former Secretary of State and a former Senator from Maine. Having contested the nomination in 1876 and 1880, the <q>Plumed Knight</q> is the leader of the Half-Breed faction of the Republican Party. Blaine has a magnetic and frank disposition, but his public record is dirtied with scandals and allegations of corruption.</p><p>Despite originally preferring General William Tecumseh Sherman, Blaine emerged as the front-runner at the convention and his momentum has carried him to the nomination. He faces a Republican Party divided into factions - Half-Breeds, Stalwarts, Independents, and ultra-reformist Mugwumps. To win the election, Blaine needs to keep the race focused on the issues and deflect from his scandalous reputation.</p>",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1884/blaine_candidate_image.png",
            "electoral_victory_message": "<h3></h3><p></p><p></p>",
            "electoral_loss_message": "<h3></h3><p></p><p></p>",
            "no_electoral_majority_message": "<h3></h3><p></p><p></p>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 317,
        "fields": {
            "first_name": "John",
            "last_name": "St. John",
            "election": 33,
            "party": "Party",
            "state": "State",
            "priority": 1,
            "description": "<p></p><p></p>",
            "color_hex": "#ffff00",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1884/",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 323,
        "fields": {
            "first_name": "Benjamin",
            "last_name": "Butler",
            "election": 33,
            "party": "Party",
            "state": "State",
            "priority": 1,
            "description": "<p></p><p></p>",
            "color_hex": "#00C100",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1884/",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 318,
        "fields": {
            "first_name": "Thomas",
            "last_name": "Hendricks",
            "election": 33,
            "party": "Democratic",
            "state": "Indiana",
            "priority": 1,
            "description": "<p></p><p></p>",
            "color_hex": "#CCCCCC",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1884/hendricks_candidate_image.png",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "<p>Thomas Andrews Hendricks is the courtly former running mate of Samuel Tilden and former Governor of Indiana. Democratic papers have spoken of a revival of the <q>old ticket</q> that almost brought Democrats the presidency, but with Tilden unavailable this year due to his health, Hendricks represents a revival of the <q>old ticket</q> with Tilden, while also serving as a bridge to Tammany Hall's <q>Honest</q> John Kelly, a personal friend of his.</p><p>If Cleveland were to pick Hendricks as his running mate, it would be the beginning of a fence-mending measure within the Democratic Party, attempting to bring back both anti-Cleveland forces at the convention and Tammany Hall. Draped in Tilden's mantle, Cleveland would represent the Old Ticket, but with a <q>boy taking his place</q></p>",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 319,
        "fields": {
            "first_name": "Henry",
            "last_name": "Davis",
            "election": 33,
            "party": "Democratic",
            "state": "West Virginia",
            "priority": 1,
            "description": "<p></p><p></p>",
            "color_hex": "#CCCCCC",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1884/davis_candidate_image.png",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "<p>Henry Gassaway Davis is a former Senator from West Virginia. A high-tariff man and staunch protectionist, Davis is a large landowner and coal baron whose banked funds and moneyed hands might assist Cleveland in winning the election.</p><p>Davis's high-tariff opinions are, however, in opposition with much of the Democratic Party, and he has many connections to Blaine - Blaine is Davis's personal friend, and his campaign manager, Steven Elkins, is his son-in-law. If Cleveland were to pick Davis, he would forego much of the Democratic base while securing much-needed funds for the campaign.</p>",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 320,
        "fields": {
            "first_name": "John",
            "last_name": "Logan",
            "election": 33,
            "party": "Republican",
            "state": "Illinois",
            "priority": 1,
            "description": "<p></p><p></p>",
            "color_hex": "#CCCCCC",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1884/logan_candidate_i_mage.png",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "<p>John Alexander <q>Black Jack</q> Logan is a Senator from Illinois and former general in the Civil War. Originally a Democrat, Logan made a name for himself as a Union war hero in the Civil War. He defected to the Republican Party, becoming one of the most respected Radical Republicans in Congress. Logan is a ferocious attack-dog, too, willing to wave the bloody shirt. He is supported by former President Grant as well as Black Republicans as the most outspoken Republican on civil rights this year.</p><p>Despite his impeccable record as a war hero, Logan is a poor orator with shifting views on finance, government, and civil service reform. Logan was also a member of the Stalwart wing of the party, contrasting with Blaine's Half-Breed leadership. As Blaine's running mate, the <q>Black Eagle</q> would present an alternative to Blaine's focus on the issues.</p>",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 321,
        "fields": {
            "first_name": "John",
            "last_name": "Sherman",
            "election": 33,
            "party": "Republican",
            "state": "Ohio",
            "priority": 1,
            "description": "<p></p><p></p>",
            "color_hex": "#CCCCCC",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1884/sherman_candidate_image.png",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "<p>John Sherman is a sitting Senator from Ohio and the brother of famed Union General William Tecumseh Sherman. With a clean slate on temperance and prohibition, Sherman can be counted on by Blaine to carry his home state. Sherman has a talent for administration, and is friends with the business community and supported by Black voters.</p><p>Sherman was one of the main opponents to Blaine for the nomination in 1884, and has promised to deliver Ohio, a crucial state, to Blaine. His name also serves as a way to wave the bloody shirt, due to his connection with his older brother. His high-tariff stance, however, might weaken the Republican ticket in states where the tariff is unpopular.</p>",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 322,
        "fields": {
            "first_name": "Robert Todd",
            "last_name": "Lincoln",
            "election": 33,
            "party": "Republican",
            "state": "Illinois",
            "priority": 1,
            "description": "<p></p><p></p>",
            "color_hex": "#CCCCCC",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1884/lincoln_candidate_image.png",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "<p>Robert Todd Lincoln is the eldest son of President Abraham Lincoln and the current United States Secretary of War. His name carries all the prestige that Blaine needs to carry the nation - the ticket would <q>elect itself</q>. He is cold, unimaginative, and reserved, however, and there are questions surrounding his personality, especially about him putting his own mother in an asylum.</p><p>More than that, though, Lincoln has stated that he does not want to run as vice presidential nominee, and his general disaffection for the presidential race and possibility to bring personal scandal into the election might hurt Blaine's chances. It would take a mountain for Blaine to move to get Lincoln on his ticket.</p>",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 0,
        "fields": {
            "first_name": "George",
            "last_name": "Washington",
            "election": 0,
            "party": "Independent",
            "state": "Virginia",
            "priority": 1,
            "description": "<p>Stoic. Methodical. Restrained. George Washington treats himself as a figure of singular historical importance and, in the eyes of Federalists, he is. His leadership during the Revolutionary War has been built by others into a thing of legends. His tight control over his emotions has allowed him to appear like a creature of inhuman modesty. Even in his old age, Washington appears large, forceful, and imposing—exactly the strong leader that a young Nation needs.</p><p>Washington is also one of the wealthiest men in the Republic. He owes his money to his inheritance of a vast slave plantation and the theft, sale, and aggressive speculation of Native lands. His vast fortune is now jeopardized by the Nation’s political instability and deteriorating economy. He desires a powerful federal government to help recoup his investments.</p>",
            "color_hex": "#ff0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://thecampaigntrail.net/static/images/1788/gwintro.png",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 178800,
        "fields": {
            "first_name": "",
            "last_name": "Washington",
            "election": 0,
            "party": "Independent",
            "state": "USA",
            "priority": 1,
            "description": "<p>tbd.</p>",
            "color_hex": "#e27036",
            "secondary_color_hex": "#f2bfa6",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1788/gwintro.png",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "",
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 178801,
        "fields": {
            "first_name": "",
            "last_name": "Anti-Federalist",
            "election": 0,
            "party": "Independent",
            "state": "USA",
            "priority": 1,
            "description": "<p>for stuff.</p>",
            "color_hex": "#0000ff",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://thecampaigntrail.net/static/images/1788/gwintro.png",
            "electoral_victory_message": "Winner!",
            "electoral_loss_message": "Loser!",
            "no_electoral_majority_message": "Majority?",
            "description_as_running_mate": "",
            "candidate_score": 1,
            "running_mate": false
        }
    }
];

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 18001,
        "fields": {
            "candidate": 201,
            "running_mate": 1003
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 18002,
        "fields": {
            "candidate": 200,
            "running_mate": 1004
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 18003,
        "fields": {
            "candidate": 200,
            "running_mate": 1005
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 194001,
        "fields": {
            "candidate": 11003,
            "running_mate": 1015
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 194002,
        "fields": {
            "candidate": 11002,
            "running_mate": 1014
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 194003,
        "fields": {
            "candidate": 11001,
            "running_mate": 11009
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 194004,
        "fields": {
            "candidate": 11000,
            "running_mate": 11005
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 194005,
        "fields": {
            "candidate": 11001,
            "running_mate": 1011
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 194006,
        "fields": {
            "candidate": 11000,
            "running_mate": 11006
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 194007,
        "fields": {
            "candidate": 11000,
            "running_mate": 11008
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 194008,
        "fields": {
            "candidate": 11001,
            "running_mate": 1010
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 194009,
        "fields": {
            "candidate": 11001,
            "running_mate": 1012
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 1940010,
        "fields": {
            "candidate": 11000,
            "running_mate": 11004
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 199601,
        "fields": {
            "candidate": 903,
            "running_mate": 915
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 199602,
        "fields": {
            "candidate": 900,
            "running_mate": 904
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 199603,
        "fields": {
            "candidate": 901,
            "running_mate": 905
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 199604,
        "fields": {
            "candidate": 901,
            "running_mate": 908
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 199605,
        "fields": {
            "candidate": 902,
            "running_mate": 909
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 199606,
        "fields": {
            "candidate": 901,
            "running_mate": 907
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 199607,
        "fields": {
            "candidate": 901,
            "running_mate": 906
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 199608,
        "fields": {
            "candidate": 902,
            "running_mate": 910
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 199609,
        "fields": {
            "candidate": 902,
            "running_mate": 911
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 1996010,
        "fields": {
            "candidate": 902,
            "running_mate": 912
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 197201,
        "fields": {
            "candidate": 801,
            "running_mate": 809
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 197202,
        "fields": {
            "candidate": 801,
            "running_mate": 810
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 197203,
        "fields": {
            "candidate": 801,
            "running_mate": 811
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 1972003,
        "fields": {
            "candidate": 801,
            "running_mate": 812
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 197205,
        "fields": {
            "candidate": 800,
            "running_mate": 805
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 197206,
        "fields": {
            "candidate": 800,
            "running_mate": 806
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 197207,
        "fields": {
            "candidate": 800,
            "running_mate": 807
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 197208,
        "fields": {
            "candidate": 800,
            "running_mate": 808
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 195601,
        "fields": {
            "candidate": 700,
            "running_mate": 704
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 195602,
        "fields": {
            "candidate": 700,
            "running_mate": 705
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 195603,
        "fields": {
            "candidate": 700,
            "running_mate": 706
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 195604,
        "fields": {
            "candidate": 701,
            "running_mate": 707
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 195605,
        "fields": {
            "candidate": 701,
            "running_mate": 708
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 195606,
        "fields": {
            "candidate": 701,
            "running_mate": 709
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 195607,
        "fields": {
            "candidate": 701,
            "running_mate": 710
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 19841,
        "fields": {
            "candidate": 600,
            "running_mate": 603
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 19842,
        "fields": {
            "candidate": 601,
            "running_mate": 604
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 19843,
        "fields": {
            "candidate": 601,
            "running_mate": 605
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 19844,
        "fields": {
            "candidate": 601,
            "running_mate": 606
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 19845,
        "fields": {
            "candidate": 601,
            "running_mate": 607
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 19081,
        "fields": {
            "candidate": 400,
            "running_mate": 405
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 19082,
        "fields": {
            "candidate": 400,
            "running_mate": 406
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 19083,
        "fields": {
            "candidate": 401,
            "running_mate": 407
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 19084,
        "fields": {
            "candidate": 401,
            "running_mate": 408
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 19085,
        "fields": {
            "candidate": 401,
            "running_mate": 409
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 1,
        "fields": {
            "candidate": 1,
            "running_mate": 4
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 2,
        "fields": {
            "candidate": 2,
            "running_mate": 6
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 3,
        "fields": {
            "candidate": 2,
            "running_mate": 7
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 4,
        "fields": {
            "candidate": 1,
            "running_mate": 5
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 193201,
        "fields": {
            "candidate": 260,
            "running_mate": 263
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 193202,
        "fields": {
            "candidate": 260,
            "running_mate": 264
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 193203,
        "fields": {
            "candidate": 260,
            "running_mate": 265
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 193204,
        "fields": {
            "candidate": 260,
            "running_mate": 266
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 193205,
        "fields": {
            "candidate": 261,
            "running_mate": 267
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 193206,
        "fields": {
            "candidate": 261,
            "running_mate": 268
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 193207,
        "fields": {
            "candidate": 261,
            "running_mate": 269
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 189201,
        "fields": {
            "candidate": 272,
            "running_mate": 281
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 189202,
        "fields": {
            "candidate": 272,
            "running_mate": 282
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 189203,
        "fields": {
            "candidate": 272,
            "running_mate": 283
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 189204,
        "fields": {
            "candidate": 271,
            "running_mate": 275
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 189205,
        "fields": {
            "candidate": 270,
            "running_mate": 278
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 189206,
        "fields": {
            "candidate": 270,
            "running_mate": 279
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 189207,
        "fields": {
            "candidate": 271,
            "running_mate": 276
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 189208,
        "fields": {
            "candidate": 270,
            "running_mate": 280
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 189209,
        "fields": {
            "candidate": 271,
            "running_mate": 277
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 198001,
        "fields": {
            "candidate": 422,
            "running_mate": 430
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 198002,
        "fields": {
            "candidate": 421,
            "running_mate": 427
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 198003,
        "fields": {
            "candidate": 422,
            "running_mate": 431
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 198004,
        "fields": {
            "candidate": 422,
            "running_mate": 432
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 198005,
        "fields": {
            "candidate": 421,
            "running_mate": 428
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 198006,
        "fields": {
            "candidate": 421,
            "running_mate": 429
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 198007,
        "fields": {
            "candidate": 420,
            "running_mate": 423
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 198008,
        "fields": {
            "candidate": 420,
            "running_mate": 424
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 198009,
        "fields": {
            "candidate": 420,
            "running_mate": 425
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 198010,
        "fields": {
            "candidate": 420,
            "running_mate": 426
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 188801,
        "fields": {
            "candidate": 440,
            "running_mate": 443
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 188802,
        "fields": {
            "candidate": 441,
            "running_mate": 445
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 188803,
        "fields": {
            "candidate": 441,
            "running_mate": 446
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 188804,
        "fields": {
            "candidate": 440,
            "running_mate": 444
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 182801,
        "fields": {
            "candidate": 450,
            "running_mate": 452
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 174333,
        "fields": {
            "candidate": 451,
            "running_mate": 453
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 196401,
        "fields": {
            "candidate": 462,
            "running_mate": 470
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 196402,
        "fields": {
            "candidate": 460,
            "running_mate": 467
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 196403,
        "fields": {
            "candidate": 461,
            "running_mate": 463
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 196404,
        "fields": {
            "candidate": 461,
            "running_mate": 464
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 196405,
        "fields": {
            "candidate": 460,
            "running_mate": 211
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 196406,
        "fields": {
            "candidate": 461,
            "running_mate": 466
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 196407,
        "fields": {
            "candidate": 461,
            "running_mate": 465
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 196408,
        "fields": {
            "candidate": 460,
            "running_mate": 468
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 196409,
        "fields": {
            "candidate": 460,
            "running_mate": 469
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 187201,
        "fields": {
            "candidate": 480,
            "running_mate": 483
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 187202,
        "fields": {
            "candidate": 481,
            "running_mate": 485
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 187203,
        "fields": {
            "candidate": 481,
            "running_mate": 486
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 187204,
        "fields": {
            "candidate": 481,
            "running_mate": 487
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 187205,
        "fields": {
            "candidate": 480,
            "running_mate": 484
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 188401,
        "fields": {
            "candidate": 315,
            "running_mate": 318
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 188402,
        "fields": {
            "candidate": 315,
            "running_mate": 319
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 188403,
        "fields": {
            "candidate": 316,
            "running_mate": 320
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 188404,
        "fields": {
            "candidate": 316,
            "running_mate": 321
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 188405,
        "fields": {
            "candidate": 316,
            "running_mate": 322
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 1996011,
        "fields": {
            "candidate": 0,
            "running_mate": 0
        }
    }
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 22,
        "candidates": [
            900,
            901,
            902,
            903
        ]
    },
    {
        "election": 17,
        "candidates": [
            600,
            601,
            602
        ]
    },
    {
        "election": 19,
        "candidates": [
            800,
            801,
            802,
            803
        ]
    },
    {
        "election": 18,
        "candidates": [
            700,
            701,
            702,
            703
        ]
    },
    {
        "election": 23,
        "candidates": [
            11000,
            11001,
            11002,
            11003
        ]
    },
    {
        "election": 2,
        "candidates": [
            400,
            401,
            402,
            403
        ]
    },
    {
        "election": 1,
        "candidates": [
            1,
            2,
            3
        ]
    },
    {
        "election": 24,
        "candidates": [
            200,
            201
        ]
    },
    {
        "election": 26,
        "candidates": [
            260,
            261,
            262
        ]
    },
    {
        "election": 27,
        "candidates": [
            271,
            270,
            272,
            274
        ]
    },
    {
        "election": 28,
        "candidates": [
            420,
            421,
            422,
            433
        ]
    },
    {
        "election": 29,
        "candidates": [
            440,
            441,
            442
        ]
    },
    {
        "election": 30,
        "candidates": [
            450,
            451
        ]
    },
    {
        "election": 31,
        "candidates": [
            460,
            461,
            462
        ]
    },
    {
        "election": 32,
        "candidates": [
            480,
            481,
            482
        ]
    },
    {
        "election": 33,
        "candidates": [
            315,
            316,
            317,
            323
        ]
    },
    {
        "election": 0,
        "candidates": [
            0,
            178801
        ]
    }
];

campaignTrail_temp.opponents_weighted_json = campaignTrail_temp.opponents_default_json;

campaignTrail_temp.temp_election_list = [
    {
        "id": 22,
        "year": 1996,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1996"
    },
    {
        "id": 17,
        "year": 1984,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1984"
    },
    {
        "id": 28,
        "year": 1980,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1980"
    },
    {
        "id": 19,
        "year": 1972,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1972"
    },
    {
        "id": 31,
        "year": 1964,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1964"
    },
    {
        "id": 18,
        "year": 1956,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1956"
    },
    {
        "id": 23,
        "year": 1940,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1940"
    },
    {
        "id": 26,
        "year": 1932,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1932"
    },
    {
        "id": 2,
        "year": 1908,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1908"
    },
    {
        "id": 27,
        "year": 1892,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1892"
    },
    {
        "id": 29,
        "year": 1888,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1888"
    },
    {
        "id": 33,
        "year": 1884,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1884"
    },
    {
        "id": 1,
        "year": 1876,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1876"
    },
    {
        "id": 32,
        "year": 1872,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1872"
    },
    {
        "id": 30,
        "year": 1828,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1828"
    },
    {
        "id": 24,
        "year": 1800,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1800"
    },
    {
        "id": 0,
        "year": 1788,
        "is_premium": 0,
        "is_historical": true,
        "display_year": "1788"
    }
];

// sync base election datasets so custom PKs are resolvable
if (typeof ree !== 'undefined' && ree) {
  ree.election_json = campaignTrail_temp.election_json;
  ree.candidate_json = campaignTrail_temp.candidate_json;
  ree.running_mate_json = campaignTrail_temp.running_mate_json;
  ree.opponents_default_json = campaignTrail_temp.opponents_default_json;
  ree.opponents_weighted_json = campaignTrail_temp.opponents_weighted_json;
}

updateCredits();
