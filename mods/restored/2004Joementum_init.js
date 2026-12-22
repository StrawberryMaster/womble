e = campaignTrail_temp;

document.head.innerHTML += `
<style>
  @keyframes fadeInScale {
    0% {
      opacity: 0;
      transform: scale(0.95);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  .overlay_window {
    animation: fadeInScale 0.3s cubic-bezier(0.3, 1.2, 0.2, 1) forwards;
    opacity: 0;
  }
</style>
`;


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
            "question_count": 30,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
]

campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 9,
        "fields": {
            "year": 2004,
            "summary": "<p>With the tragedy of 9/11 continuing to hang heavy in the minds of Americans, the political sphere looks to emulate this hawkish and vengeance-seeking national mood, nominating two warhawks.<ul><li>President George W. Bush has helped America through its darkest moment in time, but has also used the political ramifications to pass controversial legislation. Although, he's still favorited to win.</ul></li><ul><li>Running an unabashedly pro-war campaign, Lieberman needs to piece together a coalition that can break through, while keeping boiling tensions with the left-wing from simmering over too far.",
            "image_url": "https://static.wikitide.net/thewikitrailwiki/1/1a/Joemem.png",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://i.imgur.com/1RG0RCi.png",
            "recommended_reading": "<div style=\\\"overflow-y:scroll;height:370px;\\\"><h4 style=\\\"margin-top: 0.5em;\\\">some research and stuff</h4><a href=\\\"https://www.cnn.com/2024/03/27/politics/joe-lieberman/\\\" target=\\\"_blank\\\">Former Sen. Joe Lieberman dies at 82</a><br><a href=\\\"https://www.vanityfair.com/news/joe-lieberman-was-the-best-of-them/\\\" target=\\\"_blank\\\">Joe Lieberman Was the Best of Them—And There’s Not a Close Second</a><br><a href=\\\"https://prospect.org/politics/2024-04-03-joe-lieberman-helped-make-bush-president/\\\" target=\\\"_blank\\\">Joe Lieberman Not Only Backed Bush’s War; He Also Helped Make Bush President</a><br><h3>Author foreword</h3><p>Hello guys, it is Jimbo, here with V3 of Joementum. Joementum has always been one of my favorite mods from a coding standpoint. It's an easy-to-grasp scenario with an interesting premise and the ability to mesh and mold that premise in whatever way you want. I decided to go all out here, and this marks the first mod of mine that includes complicated ending pages, even if there's no CYOA in the questions themselves. Additionally, this mod is dedicated to Joe Lieberman, who sadly passed away in 2024. Thankfully, though, Joementum V1 had already been released before he passed away.<br><br><img src=\\\"https://i.chzbgr.com/full/3034622464/h92B60307/emperor-of-the-galactic-empire-and-dark-lord-of-the-sith-thats-ok-lieberman-sometimes-thinks-hes-me\\\" width=\\\"150px\\\"><br><br>Anyways, I hope you enjoyed it! And thank you for playing my 24th(?) mod!<br>I actually don't know how many mods I've made at this point, but its somewhere in the mid 20s by this point lmao</p></div>",
            "has_visits": 1,
            "no_electoral_majority_image": "https://www.jetsimon.com/public/static/images/2012-no-majority.jpg",
            "creator": "Dan Bryan",
            "display_year": "2004Joementum"
        }
    }
]

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 78,
        "fields": {
            "first_name": "Joe",
            "last_name": "Lieberman",
            "election": 9,
            "party": "Democrat",
            "state": "Connecticut",
            "priority": 2,
            "description": "<p>Joseph Isadore Lieberman is a man molded by the nineties. Elected in an upset victory in 1988, Lieberman has sermonized his piercing centrism since entering the Senate. One of the biggest Democratic supporters of the Iraq War, pundits believe that Lieberman plans to run a moderate, \"alternate administration\" planning to imitate, but not directly replicate, Bush's administration, given his establishment appeal and high support among independents. Lieberman also hopes to vindicate his and Al Gore's narrow loss in 2000 by getting a decent win in this election.</p><p>Despite winning the primaries, tensions with the Party's overbearing, dovish, and whiny left-wing have been boiling since his sweep of Super Tuesday. To win, Lieberman will somehow need to straddle the line between appealing to centrists, placating warhawks, and presenting his plan for America, all while preventing the powder keg filled with angry and bitter doves from exploding into a crisis, something \"Cheney's favorite Democrat\" might struggle with.</p>",
            "color_hex": "#2f3891",
            "secondary_color_hex": "#90C0FF",
            "is_active": 1,
            "image_url": "https://i.imgur.com/B5lnWXX.jpeg",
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
        "pk": 77,
        "fields": {
            "first_name": "George W.",
            "last_name": "Bush",
            "election": 9,
            "party": "Republican",
            "state": "Texas",
            "priority": 1,
            "description": "<p><b>For context only.</b> George Walker Bush is a man molded by the turn of the millennium. Elected in a contested victory in 2000, Bush has spent his first term championing compassionate conservatism, tax cuts, and the War on Terror. With Iraq increasingly becoming a political liability and his approval ratings slipping, the President hopes to run on his record, presenting himself as a steady hand in an increasingly uncertain world. His greatest challenge, however, may come from within his own party, where growing dissatisfaction with the war and his administration's domestic policies threatens to complicate his reelection bid.</p><p>To win, Bush will need to rally his conservative base, reassure uneasy moderates, and convince the country that four more years of his leadership are worth the gamble.</p>",
            "color_hex": "#b82729",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 1,
            "image_url": "https://i.imgur.com/jfIYdaF.png",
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
        "pk": 79,
        "fields": {
            "first_name": "Ralph",
            "last_name": "Nader",
            "election": 9,
            "party": "Green",
            "state": "Connecticut",
            "priority": 3,
            "description": "<p>Ralph Nader enters the 2000 election as the Green candidate after years as an activist and consumer advocate.</p><p>After eight years of Bill Clinton, it is clear that the United States needs a true liberal alternative -- one that will fight for fair trade, universal health care, free college, and campaign finance reform. Nader's primary goal in this election is to win 5% of the popular vote, which will qualify the Green Party for federal matching funds in 2004.</p>",
            "color_hex": "#2fb02a",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/static/images/ralph-nader-2000.jpg",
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
        "pk": 80,
        "fields": {
            "first_name": "Aaron",
            "last_name": "Russo",
            "election": 9,
            "party": "Libertarian",
            "state": "New York",
            "priority": 4,
            "description": "''",
            "color_hex": "#FFFF00",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "''",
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
        "pk": 81,
        "fields": {
            "first_name": "Dick",
            "last_name": "Cheney",
            "election": 9,
            "party": "Republican",
            "state": "Wyoming",
            "priority": 5,
            "description": "''",
            "color_hex": "#FF0000",
            "secondary_color_hex": "#FFA0A0",
            "is_active": 0,
            "image_url": "https://i.imgur.com/8b0TM0f.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p><i>\"It is easy to take liberty for granted, when you have never had it taken from you.\"</i><p>Richard Bruce Cheney, the vice-president.",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 85,
        "fields": {
            "first_name": "Mary",
            "last_name": "Landrieu",
            "election": 9,
            "party": "Democrat",
            "state": "Louisiana",
            "priority": 9,
            "description": "''",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://media.gettyimages.com/id/99619387/pt/foto/united-states-mary-landrieu.jpg?s=612x612&w=0&k=20&c=rJkPUudTwBJeqb_Q5aHnALvJoKSD8j37Yrmo7-ErvB8=",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>A populist, a centrist, and a woman, Mary Loretta Landrieu has all the qualities you want and need. First elected to the Senate in 1997, she has since positioned herself as a moderate on most issues. A fellow supporter of the war, such as yourself, she voted in favor of going to Iraq and has vocally supported the incursion since its authorization. She is also in support of educational reform, a reformation of the nation's energy policy, and other popular policies. Her presence could shift the female vote to your column, along with reinforcing your edge with independents.<p>Her biggest issue is that she does little to expand your coalition, as you are both pro-war Blue Dogs. Her support for the Iraq War makes her unpopular among leftists. And while she could gnaw away at Bush's margins down in the South, though, with both Louisiana and Arkansas being competitive with her placement on the ticket, scuffles on environmentalism and gay marriage are expected to dot the campaign, something being speculated in the media.",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 86,
        "fields": {
            "first_name": "Richard",
            "last_name": "Gephardt",
            "election": 9,
            "party": "Democrat",
            "state": "Missouri",
            "priority": 10,
            "description": "''",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://i.imgur.com/R76fazD.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>A man who always wears his ideology on his sleeve, Richard Andrew Gephardt is the esteemed congressman from Missouri, first elected way back in 1977. Starting out as a staunch conservative on many issues, such as abortion and tax cuts, he's since moved closer to the party line since then, becoming an erstwhile ally of Clinton's programs and enemy of Bush's.  As another vocal supporter of the War on Terror, Gephardt could further allow you to make sweeping gains among those concerned with national security, with an additional blue-collar edge for you.<p>With his avid support of the Iraq War, he is just about the last person that progressives want in a running mate, and his selection could push their temper over the edge. Embarassingly, his presidential run this year also fizzled out without any real substantive momentum, which is something the Bush campaign could pounce on. Also, he does little for minorities, female voters, and voters in the West. Picking Gephardt is a safe reinforcement of your values.",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 87,
        "fields": {
            "first_name": "Tom",
            "last_name": "Vilsack",
            "election": 9,
            "party": "Democrat",
            "state": "Iowa",
            "priority": 11,
            "description": "''",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://i.imgur.com/50g5n22.png",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>A stock farm boy, Thomas James Vilsack, has served as Governor of Iowa since 1997. As a loyal party man, Vilsack has towed the party line on a wide variety of topics, which can help you with established liberals. However, Vilsack's strength in agricultural issues could come into play this year if you look to hammer Bush on unique issues, allowing you to more easily boost yourself in Missouri, Iowa, and Wisconsin. Many in the pundit class are speculating on his selection, believing it to be your best bet to keep your conservative and liberal supporters together.<p>Despite his popularity among farmers and connections among traditional Democratic donors, his main drawback is his low name recognition and low minority support. While his ambivalence towards the Iraq War could come in handy with some reluctant liberals, it might not mesh well if you plan to run a staunchly pro-war campaign, and his temperate views won't be enough for any hard progressives either, due to statements he's made on it in the past. ",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 88,
        "fields": {
            "first_name": "Richard",
            "last_name": "Durbin",
            "election": 9,
            "party": "Democrat",
            "state": "Illinois",
            "priority": 12,
            "description": "''",
            "color_hex": "#0000FF",
            "secondary_color_hex": "#90C0FF",
            "is_active": 0,
            "image_url": "https://media.gettyimages.com/id/2799701/pt/foto/chicago-u-s-senator-dick-durbin-is-photographed-during-a-visit-to-theresa-house-december-10-2003.jpg?s=612x612&w=0&k=20&c=_4qNeQxHW1cLZZKcpzP54Nqa1hPpBkH3KCiZm0aFBbs=",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>A wildcard pick, Richard Joseph Durbin is the senior senator representing Illinois, being first elected in 1997. By choosing Durbin, you would be taking a massive gamble. Not only will you be completely dismissing your previously established pro-war stances, but you will also be taking more left-wing positions on various social and economic issues as concessions for his placement on the ticket. Durbin's Midwestern upbringing could help give you a more \"down-to-earth\" reputation, along with boosting your support in the Rustbelt, at the cost of the South.<p>Durbin's selection would open up a large can of worms with your reputation as a moderate voice in Congress, potentially signaling a private reconsideration of your views on the Iraq War and various other conservative economic issues. It would also muddy previously established relations with Republican leaders and with President Bush. However, if you can sell this switch, and prevent a large leftist swell, you might be able to pull through.",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 89,
        "fields": {
            "first_name": "Kucinich",
            "last_name": "Running Mate",
            "election": 9,
            "party": "Green",
            "state": "Various",
            "priority": 13,
            "description": "''",
            "color_hex": "#00C100",
            "secondary_color_hex": "#A1FFA1",
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/static/images/winona-laduke-2000.jpg",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "<p>Winona LaDuke is a Native American activist of Ojibwe ancestry. She lives in Minnesota and has been active in attempts to regain land that once belonged to various American Indian tribes. She has written a book and started organizations in support of this issue.</p>",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 90,
        "fields": {
            "first_name": "Richard",
            "last_name": "Campagna",
            "election": 9,
            "party": "Libertarian",
            "state": "Iowa",
            "priority": 14,
            "description": "''",
            "color_hex": "#FFFF00",
            "secondary_color_hex": "#FFFFC0",
            "is_active": 0,
            "image_url": "''",
            "electoral_victory_message": "''",
            "electoral_loss_message": "''",
            "no_electoral_majority_message": "''",
            "description_as_running_mate": "''",
            "candidate_score": 0,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 9340,
        "fields": {
            "first_name": "David",
            "last_name": "Cobb/Others",
            "election": 9,
            "party": "Green",
            "state": "Texas",
            "priority": 5,
            "description": "<p>to be used after Nader gets the boot</p>",
            "color_hex": "#bcbcbc",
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
        "pk": 49999,
        "fields": {
            "first_name": "Pat",
            "last_name": "LaMarche",
            "election": 9,
            "party": "Green",
            "state": "Maine",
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
        "pk": 50000,
        "fields": {
            "first_name": "Bill",
            "last_name": "Richardson",
            "election": 9,
            "party": "Democratic",
            "state": "New Mexico",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/DxC4yaF.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>A career diplomat, William Blaine Richardson III is currently serving as Governor of New Mexico, having been elected in 2002. Richardson's selection would make history as the first Hispanic running mate on a national ticket, which would allow for easy access in the Southwest, which has been polled as \"friendly\" with Richardson as your running mate. Richardson has served in various federal office posts in previous years, which could add to your argument of executive experience. Richardson would also provide a seasoned diplomatic presence to the ticket.</p><p>However, Richardson has been mired in various scandals in recent years. Such as the Wen Ho Lee controversy during his time as Secretary of Energy. Additionally, Richardson has made various statements against the Iraq War, and is requesting that you tone down your stances on the war over the campaign. Richardson would be useful in patching up things with the left-wing while being able to preserve your reputation with centrists and moderates.",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50001,
        "fields": {
            "first_name": "Hillary",
            "last_name": "Clinton",
            "election": 9,
            "party": "Democratic",
            "state": "New York",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://media.gettyimages.com/id/660497/pt/foto/new-york-sen-hillary-rodham-clinton-sports-a-new-hairstyle-at-a-press-conference-at-ground-zero-of.jpg?s=612x612&w=0&k=20&c=PY0A6cthK0yXtNaXITM_sT7mhX7ym8LU_2XyeuSidog=",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>A woman with convictions, Hillary Rodham Clinton is currently serving as Senator from New York, first elected in 2000. As husband to former President Bill Clinton, Hillary's selection would come as a major surprise to many major news networks, and would signal a burying of the hatchet with Bill's apparatus within the party. Hillary will help you greatly with female voters, liberals, and pro war voters. The two of you also worked on video game regulations. Clinton would help you in New York, and in Arkansas, which still loves her husband.</p><p>Despite the excitement generated in the media by her selection, Clinton has made it clear that she wants a high degree of power and decision making while as Vice-President, with some in the media speculating she wants to become a \"co-president\" which, shouldn't be an issue if you don't mind sharing power, which you do. Additionally, her vote to authorize the Iraq War makes her unpopular among the doves and the youth.",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50002,
        "fields": {
            "first_name": "John",
            "last_name": "McCain",
            "election": 9,
            "party": "Republican",
            "state": "Arizona",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://itsastronomical.com/assets/2004/jmccain.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>A man who knows what suffering feels like, John Sidney McCain III, is a Senator from Arizona, first elected in 1986. John McCain has been one of your best friends during your tenure in the Senate, and to say that his selection as running mate would flip this election on it's head would be an understatement. You would not only be fully cementing yourself as a passionate pro-war ticket, but you would be banking on your conservative credentials, hoping that independents can propel you to victory over Bush, of whom you would be burning your bridges with.</p><p>One of the big issues with picking John McCain is that you, a Democrat, are picking John McCain, a Republican. The media has speculated that you plan on selling it as a \"national union\" ticket, with a strong focus on fighting the War on Terror, but McCain would cause outright revolution among the youthful, dovish, left-wing of the party, and even stir consternation among mainstream Democrats for his stances on the economic and social issues of the day.",
            "candidate_score": 1,
            "running_mate": true
        }
    }
]

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 57,
        "fields": {
            "candidate": 80,
            "running_mate": 90
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 56,
        "fields": {
            "candidate": 79,
            "running_mate": 89
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 48,
        "fields": {
            "candidate": 77,
            "running_mate": 81
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 52,
        "fields": {
            "candidate": 78,
            "running_mate": 85
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 53,
        "fields": {
            "candidate": 78,
            "running_mate": 86
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 54,
        "fields": {
            "candidate": 78,
            "running_mate": 87
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 55,
        "fields": {
            "candidate": 78,
            "running_mate": 88
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 89050,
        "fields": {
            "candidate": 78,
            "running_mate": 50000
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 157109,
        "fields": {
            "candidate": 78,
            "running_mate": 50001
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 152232,
        "fields": {
            "candidate": 78,
            "running_mate": 50002
        }
    }
]

campaignTrail_temp.credits = "WNDIUA (Jimbo), special shoutout to .themccain for assisting with the endings and code 1 themeing.<br>This mod was restored by the Womble Restoration Project, with some images restored by metheguy<br>Mod dedicated to Joe Lieberman (1942-2024)"

campaignTrail_temp.opponents_default_json = [
    {
        "election": 9,
        "candidates": [
            77,
            78,
            79,
            80,
            9340
        ]
    }
]

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 9,
        "candidates": [
            77,
            78,
            79,
            80,
            9340
        ]
    }
]

campaignTrail_temp.temp_election_list = [
    {
        "id": 9,
        "year": 2004,
        "is_premium": 0,
        "display_year": "2004Joementum"
    }
]

jet_data = {
    "headerColor": "#010864",
    "windowColor": "#ffffff",
    "containerColor": "#010763",
    "innerWindowColor": "#ffffff",
    "bannerImageUrl": "https://files.catbox.moe/8dbgts.png",
    "backgroundImageUrl": "https://files.catbox.moe/rdwdoe.png",
    "endingTextColor": "#000000",
    "customQuote": "",
    "gameTitle": "Joe!"
}

//#startcode

campaignTrail_temp.achievements = {
    "Kuspoiler" : {
        "image" : "https://i.imgur.com/W4UGUhY.png",
        "description" : "Lose by the narrowest margin imaginable... again"
    },
    "Puppet" : {
        "image" : "https://static.wikitide.net/thewikitrailwiki/6/6f/Puppet.png",
        "description" : "Become a vessel and lose it all"
    },
    "You Need A Little More Hope" : {
        "image" : "https://static.wikitide.net/thewikitrailwiki/0/08/Do_better_than_Clinton_ever_did.png",
        "description" : "Do better than Clinton ever did",
        "cannotBeCheated" : true
    }
}

function addDynamicCSS() {
    var css = `
		.inner_window_question {
            height: auto;
		}
		.inner_window_question .inner_inner_window {
            height: auto;
		}
		.inner_window_question .inner_inner_window .question_form {
            height: auto;
		}

.overlay_window {
            height: auto;
		}

.recommended_reading_box {
            height: auto;
            }


    `;

    var styleElem = document.createElement('style');
    styleElem.type = 'text/css';

    styleElem.appendChild(document.createTextNode(css));

    document.head.appendChild(styleElem);
}

addDynamicCSS();

const gameThemes = {
    "Campaign Website" : function() {
        document.getElementById("header").src = "https://i.imgur.com/7rQ9ebs.png";
        document.body.style.backgroundColor = "#bfe6ff";
        document.body.background = "https://i.imgur.com/Ezpkohl.png";
        $(".container")[0].style.backgroundColor = "#010864";
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#010864";
        document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#ffffff";
        $("#game_window")[0].style.backgroundColor = "#010763";
        $(".footer")[0].style.color = "#FFFFFF";
    },
    "Windows XP" : function() {
        document.getElementById("header").src = "https://i.imgur.com/IfXrLGA.png"
        document.body.style.backgroundColor = "#727C96";
        document.body.background = "https://archive.org/download/bliss-600dpi/bliss-600dpi.png";
        $(".container")[0].style.backgroundColor = "#0062f1";
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#389e01";
        document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;
        nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#f2f1e7";
        $("#game_window")[0].style.backgroundColor = "#0062f1";
        $(".footer")[0].style.color = "#000";
        document.body.background = "https://archive.org/download/bliss-600dpi/bliss-600dpi.png"
        document.body.style.backgroundSize = "100% auto";
    }
}

// Replace old theme picker
const themePicker = document.getElementById("themePicker");
const newThemePicker = document.createElement("select");
newThemePicker.id = "themePicker";
newThemePicker.addEventListener("change", gameThemePicked);
let newInnerHTML = "";
for(theme in gameThemes) {
    newInnerHTML += `<option value="${theme}">${theme}</option>`;
}
newThemePicker.innerHTML = newInnerHTML;
themePicker.replaceWith(newThemePicker);

function gameThemePicked() {
    gameThemes[newThemePicker.value]();
}


RecReading = true

let style = document.createElement('style');
style.type = 'text/css';
style.id = 'dynamic-style';

style.innerHTML = `
  .campaign_trail_start_emphasis {
    background-color: #F8F8F8;
  }
  a:-webkit-any-link {
      color: #F8F8F8;
  }
`;

document.head.appendChild(style);

corrr = '\n              <h2>Joe!</h2>\n            ';
style.innerHTML = `
  /* Campaign trail emphasis */
  .campaign_trail_start_emphasis {
    background: linear-gradient(135deg, #010763, #1a1f7a, #2a33a0);
    color: #ffffff;
  }

  /* Inner window questions */
  .inner_window_question h3 {
    background: linear-gradient(135deg, #010763, #1c2685, #2a33a0) !important;
    color: #ffffff !important;
    text-shadow: 0 0 6px rgba(255,255,255,0.25);
  }

  /* Overlay window headers */
  .overlay_window h3 {
    background: linear-gradient(135deg, #010763, #1a237e, #303f9f) !important;
    color: #ffffff !important;
    text-shadow: 0 0 6px rgba(0,150,255,0.3);
  }

  /* Candidate & Running mate images */
  img#candidate_pic,
  img#running_mate_pic {
    border: 4px solid #1c2685;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0, 150, 255, 0.3);
    width: 140px;
    object-fit: cover;
  }

  .inner_window_sign_display {
    border: 4px solid #1c2685;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0, 150, 255, 0.3);
  }

  /* Menu container */
  #menu_container {
    background: linear-gradient(135deg, #010763, #1a1f7a, #2a33a0) !important;
    color: #ffffff;
  }
  #overall_result_container { background: transparent; }

  #results_container .person_image {
	  max-width: 270px;
	  object-fit: cover;
  }

  /* Overlay windows */
  .overlay_window {
    height: auto;
    background: linear-gradient(135deg, #010763, #1a1f7a, #2a33a0, #12194f);
    color: #e0f7ff;
    border: 1px solid rgba(255,255,255,0.1);
    box-shadow: 0 0 20px rgba(0,0,0,0.6);
  }

  /* Visit text highlight */
  .visit_text {
    background: linear-gradient(135deg, #010763, #1c2685);
    color: white;
    border-radius: .3em;
    width: fit-content;
    margin-inline: auto;
    padding: .5rem 1rem;
    box-shadow: 0 0 8px rgba(0, 120, 255, 0.3);
    font-weight: 500;
  }

  /* Map container */
  #map_container {
    background: linear-gradient(135deg, #f3f8ff, #dce9f9, #c5daf2) !important;
    background-size: 200% 200%;
    border-radius: 0.75rem;
    border: 1px solid #c5daf2;
  }

  /* Game header */
  .game_header h2 {
    color: #ffffff;
    text-shadow: 0 0 7px rgba(0,200,255,0.5), 0 0 12px rgba(0,100,200,0.25);
    letter-spacing: 0.72px;
  }

  /* --- ONLY the h3 headers inside state_info, state_result, overall_result --- */
  #state_info h3,
  #state_result h3,
  #overall_result h3 {
    background: #0b1740 !important; /* dark blue header background */
    color: #ffffff !important;      /* white header text */
  }

  /* Ensure container text stays black */
  #state_info,
  #state_result,
  #overall_result {
    color: #000000 !important; /* force container text back to black */
  }

  .person_image img {
    object-fit: cover;
  }

`;



nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#010864";

nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#ffffff";

document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;

$("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;

$(".container")[0].style.backgroundColor = "#010763";

document.getElementById("header").src = "https://i.imgur.com/7rQ9ebs.png";

document.body.background = "https://i.imgur.com/Ezpkohl.png";

document.head.innerHTML += "<style>#results_container {color:#000000;} .inner_window_w_desc {background-color:#ffffff!important;}</style>";

campaignTrail_temp.modBoxTheme = {
    "header_color": "#010864",
    "header_text_color": "#ffffff",
    "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
    "description_background_color": "#f8f8f8",
    "description_text_color": "#000000",
    "main_color": "#010864",
    "secondary_color": "#ffffff",
    "secondary_hover_color": "#dbdcdf",
    "scrollbar_color": "#ffffff #010864",
    "scrollbar_width": "auto",
    "image_border": "4px solid #ffffff",
    "ui_text_color": "#111827"
};


HistHexcolour=["#B82729","#2F3891","#5BBE44","#BCBCBC"]; HistName=[" George W. Bush"," Joe Lieberman"," Dennis Kucinich"," Russo/Cobb/Others"]; HistEV=[273,265,0,0]; HistPV=["58,593,490","57,516,457","5,031,549","2,110,188"]; HistPVP=["47.5%","46.7%"," 4.1%"," 1.7%"];


// This is a modified version of the music player
// used in the mod W. and 2004: Four More Wars.

class Song {
  constructor(title, artist, coverLink, audioOrYouTube) {
    this.title = title;
    this.artist = artist;
    this.coverLink = coverLink;

    // detect and parse YouTube IDs, otherwise treat as a standard audio link
    this.youtubeId = extractYouTubeId(audioOrYouTube);
    this.audioLink = this.youtubeId ? null : (audioOrYouTube || null);
  }
  getTitle() { return this.title; }
  getArtist() { return this.artist; }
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

let activePlaylist = new Playlist();
let audioInstance = null;
let currentVolume = 1;

// assets
const ASSETS = {
  bg: "https://i.ibb.co/dKL29kY/background.png",
  infoBg: "https://i.ibb.co/M73CBjW/overlay.png",
  btnPrev: "https://i.ibb.co/gMyNq5T/back.png",
  btnPlay: "https://i.ibb.co/G5TsX12/play.png",
  btnPause: "https://i.ibb.co/5TwzzWN/pause.png",
  btnNext: "https://i.ibb.co/5Rx0cYt/forward.png",
  volIcon: "https://i.ibb.co/9Gkg5Qp/volume.png"
};

function changePlaylist(newPlaylist) {
  activePlaylist = newPlaylist;
  activePlaylist.currentSongIndex = 0;

  updateUI(activePlaylist);

  // ensure audio exists before trying to access it
  const audio = getAudioElement();
  const song = activePlaylist.getCurrentSong();

  if (song) {
    backendSetSrcAndLoad(song, audio);
    startYTProgressPump();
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

  if (cover) cover.src = currentSong.getCoverLink();
  if (title) title.textContent = currentSong.getTitle();
  if (artist) artist.textContent = currentSong.getArtist();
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

  const defaultSongs = [
	["Rockin' the Suburbs", "Ben Folds", "https://i.scdn.co/image/ab67616d0000b273d25c579ea362aeee960d0d6b", "https://file.garden/Z7qfmQZIZjO_xV5N/RockintheSuburbs.mp3"],
	["My Father's Son", "Joe Cocker", "https://i.scdn.co/image/ab67616d0000b27354f27b752e79b12e0a848731", "https://file.garden/Z7qfmQZIZjO_xV5N/MyFathersSon.mp3"],
	["The Richest Man In Babylon", "Thievery Corporation", "https://i.scdn.co/image/ab67616d0000b273943b30cf86f0edd3fc5a3221", "https://file.garden/Z7qfmQZIZjO_xV5N/The%20Richest%20Man%20In%20Babylon.mp3"],
	["What's Going On", "A Perfect Circle", "https://i.scdn.co/image/ab67616d0000b273b899c5d781cdb8bd0788b27f", "https://file.garden/Z7qfmQZIZjO_xV5N/WhatsGoingOn.mp3"],
	["Crazy", "Kidneythieves", "https://i.scdn.co/image/ab67616d0000b273572c984d02d581f2fd9b4aa5", "https://file.garden/Z7qfmQZIZjO_xV5N/CrazyKidneythieves.mp3"],
	["Toxic", "Britney Spears", "https://upload.wikimedia.org/wikipedia/en/2/21/Britney_Spears_Toxic.png", "https://audio.jukehost.co.uk/jNs50cdopNPtwODL9d03PdI86RD035OO"],
	["Dangerous Times", "Chuck Brodsky", "https://i.imgur.com/mWxVYAG.jpeg", "https://audio.jukehost.co.uk/019f7ca8-9917-7236-a872-2d2293515d6e"],
	["Crazy in Love", "Beyonce ft. Jay-Z", "https://upload.wikimedia.org/wikipedia/en/3/30/Beyonce_-_Crazy_in_Love_%28single%29.png", "https://audio.jukehost.co.uk/fldDyOS48lzKsTrxNOJW4WK87slysxep"],
	["Let's Get It Started", "The Black Eyed Peas", "https://upload.wikimedia.org/wikipedia/en/9/9f/LetsGetItStarted.jpg", "https://audio.jukehost.co.uk/AF9EOhX8IVkcQrpm0esKn6BHnm3ntLHk"],
	["Take Me Out", "Franz Ferdinand", "https://upload.wikimedia.org/wikipedia/en/5/52/Franz_Ferdinand_-_Take_Me_Out.jpg", "https://audio.jukehost.co.uk/OxTIUsaWHysTWKkpIad4YkqIrLigrrEj"],
	["Island in the Sun", "Weezer", "https://upload.wikimedia.org/wikipedia/en/1/1d/Island_in_the_Sun_by_Weezer_Australian_single.png", "https://audio.jukehost.co.uk/ND1w5K5F3lHGICbA9MsJgHFTU8gTJPVZ"],
  ];

  if (activePlaylist.songs.length === 0) {
    defaultSongs.forEach(data => activePlaylist.addSong(new Song(...data)));
  }

  // inject CSS
  const style = document.createElement("style");
  style.textContent = `
    @keyframes sliding {
      from { transform: translateX(-30px); }
      to   { transform: translateX(100%); }
    }

    :root {
	  --xp-progress-shadow: inset 0 0 1px 0 #686868;
	  --xp-progress-value-bg: repeating-linear-gradient(90deg, #fff 0, #fff 2px, transparent 0, transparent 10px), linear-gradient(180deg, #d1a6a6 0, #c96b6b 14%, #c45d5d 28%, #a93636 42%, #b94d4d 57%, #bd5555 71%, #995454 85%, #fff);
	  --xp-progress-indeterminate-bg: repeating-linear-gradient(90deg, transparent 0, transparent 8px, #fff 0, #fff 10px, transparent 0, transparent 18px, #fff 0, #fff 20px, transparent 0, transparent 28px, #fff 0, #fff), linear-gradient(180deg, #d1a6a6 0, #c96b6b 14%, #c45d5d 28%, #a93636 42%, #b94d4d 57%, #bd5555 71%, #995454 85%, #fff);
	  --xp-range-track-shadow: 1px 0 0 #fff, 1px 1px 0 #fff, 0 1px 0 #fff, -1px 0 0 #9d9c99, -1px -1px 0 #9d9c99, 0 -1px 0 #9d9c99, -1px 1px 0 #fff, 1px -1px #9d9c99;
	  --xp-range-track-shadow-vertical: -1px 0 0 #fff, -1px 1px 0 #fff, 0 1px 0 #fff, 1px 0 0 #9d9c99, 1px -1px 0 #9d9c99, 0 -1px 0 #9d9c99, 1px 1px 0 #fff, -1px -1px #9d9c99;
	}

    /* progress bar base */
    progress {
      box-sizing: border-box; appearance: none; -webkit-appearance: none; -moz-appearance: none;
      height: 14px; padding: 1px 2px 1px 0; overflow: hidden; background-color: #fff; border: 1px solid #686868; border-radius: 4px;
      -webkit-box-shadow: var(--xp-progress-shadow); -moz-box-shadow: var(--xp-progress-shadow); box-shadow: var(--xp-progress-shadow);
      cursor: pointer; /* Ensures users know they can click it */
    }

    progress[value]::-webkit-progress-bar { background-color: transparent; }

    /* progress bar fill - Chrome / Safari / Edge */
    progress[value]::-webkit-progress-value {
      border-radius: 2px;
      background: var(--xp-progress-value-bg);
    }

    /* progress bar fill - Firefox */
    progress[value]::-moz-progress-bar {
      border-radius: 2px;
      background: var(--xp-progress-value-bg);
    }

    /* indeterminate progress bar */
    progress:not([value]) { position: relative; }

    progress:not([value])::-webkit-progress-bar {
      width: 100%;
      background: var(--xp-progress-indeterminate-bg);
      animation: sliding 2s linear infinite;
    }

    progress:not([value])::-moz-progress-bar {
      width: 100%;
      background: var(--xp-progress-indeterminate-bg);
      animation: sliding 2s linear infinite;
    }

    progress:not([value]):before {
      content: ""; position: absolute; inset: 0; box-sizing: border-box; background-color: #fff; box-shadow: var(--xp-progress-shadow);
    }

    progress:not([value]):after {
      content: ""; position: absolute; top: 1px; left: 2px; width: 100%; height: calc(100% - 2px);
      box-sizing: border-box; padding: 1px 2px; border-radius: 2px; background: var(--xp-progress-indeterminate-bg); animation: sliding 2s linear infinite;
    }

    /* range */
    input[type=range] { -webkit-appearance:none; width:100%; background:transparent }
    input[type=range]:focus { outline:none }
    .is-vertical { display:inline-block; width:4px; height:150px; transform:translateY(50%) }
    .is-vertical>input[type=range] { width:150px; height:4px; margin:0 16px 0 10px; transform-origin:left; transform:rotate(270deg) translateX(calc(-50% + 8px)) }
    .is-vertical>input[type=range]::-webkit-slider-thumb { transform:translateY(-8px) scaleX(-1) }
    .is-vertical>input[type=range]::-moz-range-thumb { transform:translateY(2px) scaleX(-1) }
    .is-vertical>input[type=range].has-box-indicator::-webkit-slider-thumb { transform:translateY(-10px) scaleX(-1) }
    .is-vertical>input[type=range].has-box-indicator::-moz-range-thumb { transform:translateY(0) scaleX(-1) }

    input[type=range]::-webkit-slider-thumb {
      -webkit-appearance:none; height:21px; width:11px; transform:translateY(-8px);
      background:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 -0.5 11 21' shape-rendering='crispEdges'%3E%3Cpath stroke='%23becbd3' d='M1 0h1M0 1h1'/%3E%3Cpath stroke='%23b6c5cd' d='M2 0h1M0 2h1'/%3E%3Cpath stroke='%23b5c4cd' d='M3 0h5M0 3h1M0 4h1M0 5h1M0 6h1M0 7h1M0 8h1M0 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23afbfc8' d='M8 0h1M0 14h1'/%3E%3Cpath stroke='%239fb2be' d='M9 0h1M0 15h1'/%3E%3Cpath stroke='%23a6d1b1' d='M1 1h1'/%3E%3Cpath stroke='%236fd16e' d='M2 1h1M1 2h1'/%3E%3Cpath stroke='%2367ce65' d='M3 1h1M1 3h1'/%3E%3Cpath stroke='%2366ce64' d='M4 1h3'/%3E%3Cpath stroke='%2362cd61' d='M7 1h1'/%3E%3Cpath stroke='%2345c343' d='M8 1h1M7 2h1'/%3E%3Cpath stroke='%2363ac76' d='M9 1h1M2 16h1m0 1h1m0 1h1'/%3E%3Cpath stroke='%23879aa6' d='M10 1h1'/%3E%3Cpath stroke='%2363cd62' d='M2 2h1'/%3E%3Cpath stroke='%2349c547' d='M3 2h1M2 3h1'/%3E%3Cpath stroke='%2347c446' d='M4 2h3'/%3E%3Cpath stroke='%2321b71f' d='M8 2h1'/%3E%3Cpath stroke='%231da41c' d='M9 2h1'/%3E%3Cpath stroke='%237d8e99' d='M10 2h1'/%3E%3Cpath stroke='%2325b923' d='M3 3h1'/%3E%3Cpath stroke='%2321b81f' d='M4 3h4M2 15h1'/%3E%3Cpath stroke='%231ea71c' d='M8 3h1'/%3E%3Cpath stroke='%231b9619' d='M9 3h1'/%3E%3Cpath stroke='%23778892' d='M10 3h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f7f7f4' d='M1 4h1M1 5h1M1 6h1M1 7h1M1 8h1M1 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f5f5f2' d='M2 4h1M2 5h1M2 6h1M2 7h1M2 8h1M2 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f3f3ef' d='M3 4h5M3 5h5M3 6h5M3 7h5M3 8h5M3 9h5m-5 1h5m-5 1h5m-5 1h5m-5 1h4m-4 1h3m-2 1h1'/%3E%3Cpath stroke='%23dcdcd9' d='M8 4h1M8 5h1M8 6h1M8 7h1M8 8h1M8 9h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23c3c3c0' d='M9 4h1M9 5h1M9 6h1M9 7h1M9 8h1M9 9h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f1f1ed' d='M7 13h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%23dbdbd8' d='M8 13h1'/%3E%3Cpath stroke='%23c4c4c1' d='M9 13h1'/%3E%3Cpath stroke='%234bc549' d='M1 14h1'/%3E%3Cpath stroke='%23f4f4f1' d='M2 14h1'/%3E%3Cpath stroke='%23e6e6e2' d='M7 14h1m-2 1h1'/%3E%3Cpath stroke='%23cececa' d='M8 14h1'/%3E%3Cpath stroke='%231a9319' d='M9 14h1'/%3E%3Cpath stroke='%23788993' d='M10 14h1'/%3E%3Cpath stroke='%2369b17b' d='M1 15h1'/%3E%3Cpath stroke='%23f2f2ee' d='M3 15h1m0 1h1'/%3E%3Cpath stroke='%23d0d0cc' d='M7 15h1m-2 1h1'/%3E%3Cpath stroke='%231a9118' d='M8 15h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%234c845a' d='M9 15h1'/%3E%3Cpath stroke='%2372838d' d='M10 15h1'/%3E%3Cpath stroke='%2391a6b2' d='M1 16h1m0 1h1m0 1h1m0 1h1'/%3E%3Cpath stroke='%2321b61f' d='M3 16h1m0 1h1'/%3E%3Cpath stroke='%23e7e7e3' d='M5 16h1'/%3E%3Cpath stroke='%234b8259' d='M8 16h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%236e7e88' d='M9 16h1m-2 1h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%23d7d7d4' d='M5 17h1'/%3E%3Cpath stroke='%231da21b' d='M5 18h1'/%3E%3Cpath stroke='%23589868' d='M5 19h1'/%3E%3Cpath stroke='%2380929e' d='M5 20h1'/%3E%3C/svg%3E");
    }
    input[type=range]::-moz-range-thumb {
      height:21px; width:11px; border:0; border-radius:0; transform:translateY(2px);
      background:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 -0.5 11 21' shape-rendering='crispEdges'%3E%3Cpath stroke='%23becbd3' d='M1 0h1M0 1h1'/%3E%3Cpath stroke='%23b6c5cd' d='M2 0h1M0 2h1'/%3E%3Cpath stroke='%23b5c4cd' d='M3 0h5M0 3h1M0 4h1M0 5h1M0 6h1M0 7h1M0 8h1M0 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23afbfc8' d='M8 0h1M0 14h1'/%3E%3Cpath stroke='%239fb2be' d='M9 0h1M0 15h1'/%3E%3Cpath stroke='%23a6d1b1' d='M1 1h1'/%3E%3Cpath stroke='%236fd16e' d='M2 1h1M1 2h1'/%3E%3Cpath stroke='%2367ce65' d='M3 1h1M1 3h1'/%3E%3Cpath stroke='%2366ce64' d='M4 1h3'/%3E%3Cpath stroke='%2362cd61' d='M7 1h1'/%3E%3Cpath stroke='%2345c343' d='M8 1h1M7 2h1'/%3E%3Cpath stroke='%2363ac76' d='M9 1h1M2 16h1m0 1h1m0 1h1'/%3E%3Cpath stroke='%23879aa6' d='M10 1h1'/%3E%3Cpath stroke='%2363cd62' d='M2 2h1'/%3E%3Cpath stroke='%2349c547' d='M3 2h1M2 3h1'/%3E%3Cpath stroke='%2347c446' d='M4 2h3'/%3E%3Cpath stroke='%2321b71f' d='M8 2h1'/%3E%3Cpath stroke='%231da41c' d='M9 2h1'/%3E%3Cpath stroke='%237d8e99' d='M10 2h1'/%3E%3Cpath stroke='%2325b923' d='M3 3h1'/%3E%3Cpath stroke='%2321b81f' d='M4 3h4M2 15h1'/%3E%3Cpath stroke='%231ea71c' d='M8 3h1'/%3E%3Cpath stroke='%231b9619' d='M9 3h1'/%3E%3Cpath stroke='%23778892' d='M10 3h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f7f7f4' d='M1 4h1M1 5h1M1 6h1M1 7h1M1 8h1M1 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f5f5f2' d='M2 4h1M2 5h1M2 6h1M2 7h1M2 8h1M2 9h1m-1 1h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f3f3ef' d='M3 4h5M3 5h5M3 6h5M3 7h5M3 8h5M3 9h5m-5 1h5m-5 1h5m-5 1h5m-5 1h4m-4 1h3m-2 1h1'/%3E%3Cpath stroke='%23dcdcd9' d='M8 4h1M8 5h1M8 6h1M8 7h1M8 8h1M8 9h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23c3c3c0' d='M9 4h1M9 5h1M9 6h1M9 7h1M9 8h1M9 9h1m-1 1h1m-1 1h1m-1 1h1'/%3E%3Cpath stroke='%23f1f1ed' d='M7 13h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%23dbdbd8' d='M8 13h1'/%3E%3Cpath stroke='%23c4c4c1' d='M9 13h1'/%3E%3Cpath stroke='%234bc549' d='M1 14h1'/%3E%3Cpath stroke='%23f4f4f1' d='M2 14h1'/%3E%3Cpath stroke='%23e6e6e2' d='M7 14h1m-2 1h1'/%3E%3Cpath stroke='%23cececa' d='M8 14h1'/%3E%3Cpath stroke='%231a9319' d='M9 14h1'/%3E%3Cpath stroke='%23788993' d='M10 14h1'/%3E%3Cpath stroke='%2369b17b' d='M1 15h1'/%3E%3Cpath stroke='%23f2f2ee' d='M3 15h1m0 1h1'/%3E%3Cpath stroke='%23d0d0cc' d='M7 15h1m-2 1h1'/%3E%3Cpath stroke='%231a9118' d='M8 15h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%234c845a' d='M9 15h1'/%3E%3Cpath stroke='%2372838d' d='M10 15h1'/%3E%3Cpath stroke='%2391a6b2' d='M1 16h1m0 1h1m0 1h1m0 1h1'/%3E%3Cpath stroke='%2321b61f' d='M3 16h1m0 1h1'/%3E%3Cpath stroke='%23e7e7e3' d='M5 16h1'/%3E%3Cpath stroke='%234b8259' d='M8 16h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%236e7e88' d='M9 16h1m-2 1h1m-2 1h1m-2 1h1'/%3E%3Cpath stroke='%23d7d7d4' d='M5 17h1'/%3E%3Cpath stroke='%231da21b' d='M5 18h1'/%3E%3Cpath stroke='%23589868' d='M5 19h1'/%3E%3Cpath stroke='%2380929e' d='M5 20h1'/%3E%3C/svg%3E");
    }
    input[type=range]::-webkit-slider-runnable-track { width:100%; height:2px; box-sizing:border-box; background:#ecebe4; border-right:1px solid #f3f2ea; border-bottom:1px solid #f3f2ea; border-radius:2px; box-shadow:1px 0 0 #fff,1px 1px 0 #fff,0 1px 0 #fff,-1px 0 0 #9d9c99,-1px -1px 0 #9d9c99,0 -1px 0 #9d9c99,-1px 1px 0 #fff,1px -1px #9d9c99 }
    input[type=range]::-moz-range-track { width:100%; height:2px; box-sizing:border-box; background:#ecebe4; border-right:1px solid #f3f2ea; border-bottom:1px solid #f3f2ea; border-radius:2px; box-shadow:1px 0 0 #fff,1px 1px 0 #fff,0 1px 0 #fff,-1px 0 0 #9d9c99,-1px -1px 0 #9d9c99,0 -1px 0 #9d9c99,-1px 1px 0 #fff,1px -1px #9d9c99 }
    .is-vertical>input[type=range]::-webkit-slider-runnable-track { border-left:1px solid #f3f2ea; border-right:0; border-bottom:1px solid #f3f2ea; box-shadow:-1px 0 0 #fff,-1px 1px 0 #fff,0 1px 0 #fff,1px 0 0 #9d9c99,1px -1px 0 #9d9c99,0 -1px 0 #9d9c99,1px 1px 0 #fff,-1px -1px #9d9c99 }
    .is-vertical>input[type=range]::-moz-range-track { border-left:1px solid #f3f2ea; border-right:0; border-bottom:1px solid #f3f2ea; box-shadow:-1px 0 0 #fff,-1px 1px 0 #fff,0 1px 0 #fff,1px 0 0 #9d9c99,1px -1px 0 #9d9c99,0 -1px 0 #9d9c99,1px 1px 0 #fff,-1px -1px #9d9c99 }

    /* actual player styling */
    #player {
      border: 3px solid #C9C9C9;
      display: flex;
      flex-direction: row;
      height: 191px;
      background: linear-gradient(180deg, #ffffff 0%, #f0eff6 15%, #c9c8df 32%, #999cc5 45%, #666d9f 60%, #666d9f 100%);
      font-family: sans-serif;
    }
    #display-box { display: flex; align-items: center; width: 50%; }
    #cover { width: 176px; height: 176px; object-fit: cover; }

    #info-container {
      display: flex;
      flex-direction: row;
      height: 178px;
      width: 127px;
      margin-top: 3px;
      background-image: url("${ASSETS.infoBg}");
      background-size: cover;
      color: white;
    }

    #song-info { width: 100%; padding: 5px; box-sizing: border-box; }
    #title { font-weight: normal; font-size: 15px; line-height: 1.1; }
    #artist { margin: 0; opacity: 0.95; }

    #controls-container {
      display: flex; flex-direction: column; align-items: center;
      margin: 10px; width: 100%; padding-top: 15px;
    }

    #controls {
      display: flex; flex-direction: row; justify-content: center;
      width: 80%; cursor: pointer;
    }
    #controls img { transition: transform 0.1s; }
    #controls img:active { transform: scale(0.95); }

    #progress-bar-container { width: 100%; }
    #progress-bar { width: 80%; display: block; margin: 20px auto 0 auto; }

    #volume-container {
      display: flex; flex-direction: column; align-items: center; justify-content: center;
    }
    #player .is-vertical {
      height: 126px;
      margin-left: 23%;
      margin: 0 1.2em 1em 0;
    }
    #player .is-vertical>input[type=range] { width: 125px; }
    #volume-display { font-weight: bold; display: none; }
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
        <progress id="progress-bar" value="0" max="100"></progress>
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
  const progressBar = document.getElementById("progress-bar");
  const volumeSlider = document.getElementById("volumeSlider");
  const volDisplay = document.getElementById("volume-display");

  // play/pause
  playPauseBtn.addEventListener("click", () => {
    if (isYouTubeSong(ytCurrentSong())) {
      const playing = window.YT?.PlayerState
        ? ytPlayer?.getPlayerState?.() === YT.PlayerState.PLAYING
        : false;
      if (playing) {
        backendPause(audio);
        updatePlayPauseIcon(false);
      } else {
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
    backendSetSrcAndLoad(activePlaylist.getCurrentSong(), audio);
    startYTProgressPump();
    backendPlay(audio);
    updatePlayPauseIcon(true);
  };

  ytHooks.onEnded = () => {
    activePlaylist.playNext();
    playSongAtIndex();
  };

  ytHooks.onProgress = () => {
    const duration = backendGetDuration();
    if (Number.isFinite(duration) && duration > 0) {
      progressBar.value = (backendGetCurrentTime() / duration) * 100;
    }
  };

  nextBtn.addEventListener("click", () => {
    activePlaylist.playNext();
    playSongAtIndex();
  });

  prevBtn.addEventListener("click", () => {
    activePlaylist.playPrevious();
    playSongAtIndex();
  });

  // progressbar
  const paintProgress = () => {
    const duration = backendGetDuration();
    if (Number.isFinite(duration) && duration > 0) {
      progressBar.value = (backendGetCurrentTime() / duration) * 100;
    }
  };

  audio.addEventListener("timeupdate", paintProgress);

  audio.addEventListener("ended", () => {
    activePlaylist.playNext();
    playSongAtIndex();
  });

  progressBar.addEventListener("click", function (e) {
    const duration = backendGetDuration();
    if (Number.isFinite(duration) && duration > 0) {
      const rect = this.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      backendSeekTo((clickX / rect.width) * duration);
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

setupMusicPlayer();

//#endcode
