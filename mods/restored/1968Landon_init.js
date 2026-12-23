campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 4,
        "fields": {
            "year": 1968,
            "summary": "<div style='overflow:auto;height:200px;'><p>The 1960s have proven to be turbulent times for the American people, with riots breaking out in cities across the nation over the Vietnam War and civil rights. Lyndon Johnson has declared he will not serve another term after a poor primary performance, leaving his successor Hubert Humphrey to pick up the pieces.</p><p>Republicans are as divided as ever following the 1968 primaries when, against all odds and rejecting conventional wisdom, Alf Landon won the nomination. This strange episode in party politics has morphed the Humphrey campaign from one of hopeless optimism to reasonable confidence in their chances, despite the rumblings in Dixie from George Wallace.</p><p>Americans fed up with the Johnson administration are wincing at how the election is shaping up, and are presented with two alternatives, neither of which are especially appealing, albeit for vastly differing reasons. Can Landon unite his party and take back the White House? Or will Humphrey coast to victory given the nature of his opponents?</p></div>",
			"site_description": "<p>The 1960s have proven to be turbulent times for the American people, with riots breaking out in cities across the nation over the Vietnam War and civil rights. Lyndon Johnson has declared he will not serve another term after a poor primary performance, leaving his successor Hubert Humphrey to pick up the pieces.</p><p>Republicans are as divided as ever following the 1968 primaries when, against all odds and rejecting conventional wisdom, Alf Landon won the nomination. This strange episode in party politics has morphed the Humphrey campaign from one of hopeless optimism to reasonable confidence in their chances, despite the rumblings in Dixie from George Wallace.</p><p>Americans fed up with the Johnson administration are wincing at how the election is shaping up, and are presented with two alternatives, neither of which are especially appealing, albeit for vastly differing reasons. Can Landon unite his party and take back the White House? Or will Humphrey coast to victory given the nature of his opponents?</p>",
            "image_url": "https://media.gettyimages.com/id/654287510/pt/foto/night-time-view-of-an-american-flag-above-the-lincoln-memorial-reflecting-pool-in-front-of-the.jpg?s=612x612&w=0&k=20&c=G2twwy-51ZrZP_Wl-LESRQwxVBxTBaKlr1HECiknCIs=",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://media.gettyimages.com/id/1486783401/pt/foto/massachusetts-senator-edward-brooke-holding-large-gavel-at-podium-during-republican-national.jpg?s=612x612&w=0&k=20&c=6PjByPvKfiq_fdAXS4TBxJHBzXiWfIjUMsUQx2NrQR8=",
            "recommended_reading": "<div style='overflow:auto;height:357px;font-size:1em;'><h3 style='margin-top:0.5em;'>Hey, thanks for playing.</h3><p>This was my first ever mod (I'm sure it shows lol), but I'm so very glad I was able to finish it and put it out there for everyone to play.</p><p>I'm no coder, so this whole thing was definitely a learning experience for me. While I was mostly able to figure it out on my own, I want to give a big shoutout to u/OfficialAiden for helping me with getting the ending codes to work. I was very close to just giving up and putting in generic endings, but I'm glad I didn't. Another massive shoutout to u/KevinMacB, who was the creator of this mod concept.</p><p>This whole thing came about as a joke, I remember it well. There was some poll for a mod that never got made where Alf Landon won the nomination as a write-in candidate in the 1968 GOP primaries. This annoyed the person who wanted to make the mod, and a few days later, Kevin made a code 1 showing Alf Landon as the nominee in a mod concept of his own. I was scrolling through some of my comments on my Reddit account (mainly to see if something aged poorly) and I saw the post Kevin made about 9 months ago. When I reached out, I asked him if it was still in development, and if not, if he would mind if I were to take over producing the mod. Only a few minutes later he responded and gave me the go-ahead. It's a silly mod just based on the nature of Landon's candidacy, but I tried to make it as serious as possible.</p><p>I hope the end result was worth it, and you had fun playing as the Mossman himself.</p><h3>-M.</h3></div>",
            "recommended_reading_enabled": true,
            "has_visits": 1,
            "no_electoral_majority_image": "https://upload.wikimedia.org/wikipedia/commons/3/39/United_States_Capitol_at_night_01.jpg",
            "display_year": "1968Landon"
        }
    }
];

campaignTrail_temp.temp_election_list = [
    {
        "id": 4,
        "year": 1968,
        "is_premium": 0,
        "display_year": "1968Landon"
    }
];

campaignTrail_temp.credits = "u/balungus (writing and coding), u/KevinMacB (original concept), u/OfficialAiden (ending codes)";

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
        "pk": 23,
        "fields": {
            "first_name": "Alf",
            "last_name": "Landon",
            "election": 4,
            "party": "Republican",
            "state": "Kansas",
            "priority": 1,
            "description": "<div style='overflow:auto;height:205px;margin-top:-1em'><p>The 1968 Republican Party primaries ended in perhaps the most unexpected way imaginable when the frontrunner, California Governor and former Vice President Richard Nixon, was exposed for having the campaign headquarters of his opponent in the 1962 California gubernatorial election wiretapped. After suspending his campaign, Nelson Rockefeller seemed to be the presumptive nominee early on before Alfred Landon won several upset victories, culminating in the latter narrowly clinching the nomination.</p><p>Alfred Mossman Landon is the infamous loser of the 1936 election, the result being the largest electoral landslide for any election to date. His experience in politics begins and ends at being a two-term Kansan governor in the mid-30s, and he has now returned to the political spotlight 32 years after his devastating loss. His return to public prominence is mainly due to his speaking tours on college campuses, dubbed \"Landon Lectures\", endearing him to the youth, who were his biggest demographic in his primary campaign.</p><p>Landon, when running in 1936, was known as something of a fiscal conservative, despite his campaign tepidly focusing on maintaining the New Deal. His vocal support of Johnson's Great Society will rankle many in his party, unless he is able to effectively thread the needle on the matter. Moderate to liberal on social policy, it's unlikely he would be able to compete with Wallace in the South. Along with this, he must soothe concerns regarding not only the long gap in his political resume, but his age as well, as he would be 81 years old by election day. The first step is uniting his party, and correcting the mistakes from his original campaign so long ago.</p><p>Can Alf Landon pull off an upset victory 32 years in the making?</p></div>",
            "color_hex": "#b03227",
            "secondary_color_hex": "#d4746b",
            "is_active": 1,
            "image_url": "https://dolearchivecollections.ku.edu/index.php?p=digitallibrary/getfile&id=4635&preview=long",
            "electoral_victory_message": "<h3>Congratulations! You have won the 1968 presidential election!</h3>",
            "electoral_loss_message": "<h3>Sorry, you have lost the 1968 presidential election.</h3>",
            "no_electoral_majority_message": "<h3>WALLACE DEADLOCKS, CIVIL RIGHTS ADVOCATES TREMBLE</h3>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false,
            "scrollable": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 26,
        "fields": {
            "first_name": "Nelson",
            "last_name": "Rockefeller",
            "election": 4,
            "party": "Republican",
            "state": "New York",
            "priority": 1,
            "description": "<div style='overflow:auto;height:205px;margin-top:-1em'><p>Nelson Aldrich Rockefeller was your main competitor for the nomination. By selecting him, you would double down on your image, possibly peeling away some votes from Humphrey, and mend a few fences in the Republican Party, which you desperately need to do.</p><p>The popular three-term governor of New York and prominent member of the wealthy Rockefeller family, Nelson is notable this election for his law and order policies enacted in New York, as well as his efforts in fighting discrimination statewide. However, his status as a liberal Republican is sure to strengthen conservative dissatisfaction if he is selected, and may just convince them to stay home this year, or even vote for Wallace.</p><p>Then again, winning New York could offset the loss of several states, if you think that's a gamble worth taking. Is a ticket of two liberal Republicans still viable in 1968?</p></div>",
            "color_hex": "#b03227",
            "secondary_color_hex": "#d4746b",
            "is_active": 0,
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/7/76/Governor_Nelson_Rockefeller_%28cropped2%29.png",
            "electoral_victory_message": "<h3>REAL PATRIOT DUMMY EXAMPLE SWEEPS</h3>",
            "electoral_loss_message": "<h3>Fake News?</h3>",
            "no_electoral_majority_message": "<h3>DUMMY EXAMPLE RETURNS TO HELL</h3>",
            "description_as_running_mate": "<div style='overflow:auto;height:205px;margin-top:-1em'><p>Nelson Aldrich Rockefeller was your main competitor for the nomination. By selecting him, you would double down on your image, possibly peeling away some votes from Humphrey, and mend a few fences in the Republican Party, which you desperately need to do.</p><p>The popular three-term governor of New York and prominent member of the wealthy Rockefeller family, Nelson is notable this election for his law and order policies enacted in New York, as well as his efforts in fighting discrimination statewide. However, his status as a liberal Republican is sure to strengthen conservative dissatisfaction if he is selected, and may just convince them to stay home this year, or even vote for Wallace.</p><p>Then again, winning New York could offset the loss of several states, if you think that's a gamble worth taking. Is a ticket of two liberal Republicans still viable in 1968?</p></div>",
            "candidate_score": 1,
            "running_mate": true,
            "scrollable": false,
            "partner": "0"
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 27,
        "fields": {
            "first_name": "George",
            "last_name": "Bush",
            "election": 4,
            "party": "Republican",
            "state": "Texas",
            "priority": 1,
            "description": "<div style='overflow:auto;height:205px;margin-top:-1em'><p>George Herbert Walker Bush is a freshman Representative from Texas representing the 7th district of the state. The son of Connecticut Senator Prescott Bush, you've discovered that George was considered as a running mate for Nixon had he not been exposed as he was during the primaries.</p><p>Having served as an accomplished pilot during the second World War and attending Yale, Bush moved to Texas with his family and entered the oil business, co-founding the profitable Zapata Petroleum Corporation. After leaving Zapata in the 60s, Bush entered politics running for the chair of his local Republican Party, where he supported Barry Goldwater in 1964. That same year, George ran against Senator Ralph Yarborough. Though he lost by twelve points, he was looked upon favorably by Texas Republicans as the future of the party in the state.</p><p>Bush is more conservative than yourself, and could be an effective way of garnering some support from that wing of the party. That said, Texas is unlikely to be competitive, but he could aid you in other areas of the South to some extent. Having Bush, a freshman Representative, on the ticket won't quiet the criticisms on lack of experience, but he's certainly youthful compared to you, and should be a good campaigner.</p></div>",
            "color_hex": "#b03227",
            "secondary_color_hex": "#d4746b",
            "is_active": 0,
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/0/0f/George_H._W._Bush_91st_Congress.jpg",
            "electoral_victory_message": "<h3>REAL PATRIOT DUMMY EXAMPLE SWEEPS</h3>",
            "electoral_loss_message": "<h3>Fake News?</h3>",
            "no_electoral_majority_message": "<h3>DUMMY EXAMPLE RETURNS TO HELL</h3>",
            "description_as_running_mate": "<div style='overflow:auto;height:205px;margin-top:-1em'><p>George Herbert Walker Bush is a freshman Representative from Texas representing the 7th district of the state. The son of Connecticut Senator Prescott Bush, you've discovered that George was considered as a running mate for Nixon had he not been exposed as he was during the primaries.</p><p>Having served as an accomplished pilot during the second World War and attending Yale, Bush moved to Texas with his family and entered the oil business, co-founding the profitable Zapata Petroleum Corporation. After leaving Zapata in the 60s, Bush entered politics running for the chair of his local Republican Party, where he supported Barry Goldwater in 1964. That same year, George ran against Senator Ralph Yarborough. Though he lost by twelve points, he was looked upon favorably by Texas Republicans as the future of the party in the state.</p><p>Bush is more conservative than yourself, and could be an effective way of garnering some support from that wing of the party. That said, Texas is unlikely to be competitive, but he could aid you in other areas of the South to some extent. Having Bush, a freshman Representative, on the ticket won't quiet the criticisms on lack of experience, but he's certainly youthful compared to you, and should be a good campaigner.</p></div>",
            "candidate_score": 1,
            "running_mate": true,
            "scrollable": false,
            "partner": "0"
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 28,
        "fields": {
            "first_name": "Ray",
            "last_name": "Shafer",
            "election": 4,
            "party": "Republican",
            "state": "Pennsylvania",
            "priority": 1,
            "description": "<div style='overflow:auto;height:205px;margin-top:-1em'><p>Raymond Philip Shafer is the recently elected Governor of Pennsylvania, who previously served as the Lieutenant Governor of the state under Bill Scranton, and served in the Pennsylvania Senate prior to that. A member of the moderate wing of the party, Shafer supported Rockefeller in the primaries and was able to move the state into his column. Despite this, Shafer would be willing to accept were you to invite him onto the ticket.</p><p>While no wing of the party would be especially opposed to Shafer, he's not well-known nationally. He also doesn't have much of a record to point to policy-wise, but he was noted as a vigorous campaigner during his election cycles. A moderate from an Eastern state may be enough to bring some Republicans back into the fold, and Shafer could certainly assist in swinging his home state your way.</p><p>Shafer is an uncontroversial pick who wouldn't ruffle any feathers, but maybe that's just what you need?</p></div>",
            "color_hex": "#b03227",
            "secondary_color_hex": "#d4746b",
            "is_active": 0,
            "image_url": "https://media.gettyimages.com/id/2245345377/pt/foto/governor-raymond-p-shafer-of-pennsylvania-harrisburg-pennsylvania-may-2nd-1968.jpg?s=612x612&w=0&k=20&c=kjGmhVt7mfgqC0tizYgwkVhLy87QyVAsqeCzlQuu9t4=",
            "electoral_victory_message": "<h3>REAL PATRIOT DUMMY EXAMPLE SWEEPS</h3>",
            "electoral_loss_message": "<h3>Fake News?</h3>",
            "no_electoral_majority_message": "<h3>DUMMY EXAMPLE RETURNS TO HELL</h3>",
            "description_as_running_mate": "<div style='overflow:auto;height:205px;margin-top:-1em'><p>Raymond Philip Shafer is the recently elected Governor of Pennsylvania, who previously served as the Lieutenant Governor of the state under Bill Scranton, and served in the Pennsylvania Senate prior to that. A member of the moderate wing of the party, Shafer supported Rockefeller in the primaries and was able to move the state into his column. Despite this, Shafer would be willing to accept were you to invite him onto the ticket.</p><p>While no wing of the party would be especially opposed to Shafer, he's not well-known nationally. He also doesn't have much of a record to point to policy-wise, but he was noted as a vigorous campaigner during his election cycles. A moderate from an Eastern state may be enough to bring some Republicans back into the fold, and Shafer could certainly assist in swinging his home state your way.</p><p>Shafer is an uncontroversial pick who wouldn't ruffle any feathers, but maybe that's just what you need?</p></div>",
            "candidate_score": 1,
            "running_mate": true,
            "scrollable": false,
            "partner": "0"
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 29,
        "fields": {
            "first_name": "Earl",
            "last_name": "Warren",
            "election": 4,
            "party": "Republican",
            "state": "California",
            "priority": 1,
            "description": "<div style='overflow:auto;height:205px;margin-top:-1em'><p>Earl Warren is, well, the most surprising person you could announce as your running mate.</p><p>Warren has been serving as the Chief Justice of the Supreme Court for almost fifteen years, and prior to that served as a district attorney, attorney general, and Governor of California, before running with Thomas Dewey in 1948. Warren recently announced his retirement from the Supreme Court, so in a sense, he's a free agent. Assuming, of course, you could convince him to join your ticket.</p><p>It goes without saying that Earl would be the most qualified running mate in history, and would immediately quiet any concerns of an inexperienced ticket. Warren is so qualified, in fact, that many would wonder why he's not at the top of the ticket. His home state of California would definitely be easier to swing your way, and his history of writing majority opinions in cases such as <em>Brown v. Board of Education</em> and <em>Loving v. Virginia</em> would definitely make social liberals turn their head in your direction.</p><p>Earl is not without his downsides, however, as he's not much younger than yourself, and his aforementioned SCOTUS record will pretty much eliminate any chance you might have had in Dixie. But if his advantages can outweigh these, Humphrey will definitely have a tough fight on his hands this November.</p></div>",
            "color_hex": "#b03227",
            "secondary_color_hex": "#d4746b",
            "is_active": 0,
            "image_url": "https://media.gettyimages.com/id/516571504/pt/foto/washington-d-c-closeups-chief-justice-of-the-supreme-court-earl-warren.jpg?s=612x612&w=0&k=20&c=k0dbaTcEyQ1Br3FWnillmeNfq0WY008qS33Yj82q8ek=",
            "electoral_victory_message": "<h3>REAL PATRIOT DUMMY EXAMPLE SWEEPS</h3>",
            "electoral_loss_message": "<h3>Fake News?</h3>",
            "no_electoral_majority_message": "<h3>DUMMY EXAMPLE RETURNS TO HELL</h3>",
            "description_as_running_mate": "<div style='overflow:auto;height:205px;margin-top:-1em'><p>Earl Warren is, well, the most surprising person you could announce as your running mate.</p><p>Warren has been serving as the Chief Justice of the Supreme Court for almost fifteen years, and prior to that served as a district attorney, attorney general, and Governor of California, before running with Thomas Dewey in 1948. Warren recently announced his retirement from the Supreme Court, so in a sense, he's a free agent. Assuming, of course, you could convince him to join your ticket.</p><p>It goes without saying that Earl would be the most qualified running mate in history, and would immediately quiet any concerns of an inexperienced ticket. Warren is so qualified, in fact, that many would wonder why he's not at the top of the ticket. His home state of California would definitely be easier to swing your way, and his history of writing majority opinions in cases such as <em>Brown v. Board of Education</em> and <em>Loving v. Virginia</em> would definitely make social liberals turn their head in your direction.</p><p>Earl is not without his downsides, however, as he's not much younger than yourself, and his aforementioned SCOTUS record will pretty much eliminate any chance you might have had in Dixie. But if his advantages can outweigh these, Humphrey will definitely have a tough fight on his hands this November.</p></div>",
            "candidate_score": 1,
            "running_mate": true,
            "scrollable": true,
            "partner": "0"
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 24,
        "fields": {
            "first_name": "Hubert",
            "last_name": "Humphrey",
            "election": 4,
            "party": "Democratic",
            "state": "Minnesota",
            "priority": 1,
            "description": "<p>Hubert Horatio Humphrey is the vice president and blah blah blah you shouldn't even be able to see this in-game so why does it even matter lmao</p>",
            "color_hex": "#2b5c8f",
            "secondary_color_hex": "#6d95bf",
            "is_active": 0,
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Hubert_H._Humphrey_1968_presidential_campaign._%28cropped1%29.jpg",
            "electoral_victory_message": "<h3>REAL PATRIOT DUMMY EXAMPLE SWEEPS</h3>",
            "electoral_loss_message": "<h3>Fake News?</h3>",
            "no_electoral_majority_message": "<h3>DUMMY EXAMPLE RETURNS TO HELL</h3>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false,
            "scrollable": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 30,
        "fields": {
            "first_name": "Ed",
            "last_name": "Muskie",
            "election": 4,
            "party": "Democratic",
            "state": "Maine",
            "priority": 1,
            "description": "<p>Edmund Muskie is some Melvin from Maine who is HHH's running mate and guess what? If you're reading this YOU'RE A NERD, he won't be visible in game so whatever</p>",
            "color_hex": "#2b5c8f",
            "secondary_color_hex": "#6d95bf",
            "is_active": 0,
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/6/61/Edmund_Muskie.jpg",
            "electoral_victory_message": "<h3>REAL PATRIOT DUMMY EXAMPLE SWEEPS</h3>",
            "electoral_loss_message": "<h3>Fake News?</h3>",
            "no_electoral_majority_message": "<h3>DUMMY EXAMPLE RETURNS TO HELL</h3>",
            "description_as_running_mate": "<p>Edmund Muskie is some Melvin from Maine who is HHH's running mate and guess what? If you're reading this YOU'RE A NERD, he won't be visible in game so whatever</p>",
            "candidate_score": 1,
            "running_mate": true,
            "scrollable": false,
            "partner": "5"
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 25,
        "fields": {
            "first_name": "George",
            "last_name": "Wallace",
            "election": 4,
            "party": "American Independent",
            "state": "Alabama",
            "priority": 1,
            "description": "<p>George Corley Wallave-shington is a racist from Alabama who woah, whooptie-doo, will do better this year because he's running against two liberals. He might deadlock the election so that's cringe and why are you reading this rn, just play the mod</p>",
            "color_hex": "#c99326",
            "secondary_color_hex": "#e2bd6d",
            "is_active": 0,
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/e/ee/George_C._Wallace_colorized.jpg",
            "electoral_victory_message": "<h3>REAL PATRIOT DUMMY EXAMPLE SWEEPS</h3>",
            "electoral_loss_message": "<h3>Fake News?</h3>",
            "no_electoral_majority_message": "<h3>DUMMY EXAMPLE RETURNS TO HELL</h3>",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false,
            "scrollable": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 31,
        "fields": {
            "first_name": "Curtis",
            "last_name": "LeMay",
            "election": 4,
            "party": "Republican",
            "state": "Ohio",
            "priority": 1,
            "description": "<p>Curtis LeMay is some general from Ohio and who really cares bc this won't be readable in game, he loves nukes I guess</p>",
            "color_hex": "#c99326",
            "secondary_color_hex": "#e2bd6d",
            "is_active": 0,
            "image_url": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Curtis_LeMay_%28USAF%29_%28cropped_closein_3x4%29.jpg",
            "electoral_victory_message": "<h3>REAL PATRIOT DUMMY EXAMPLE SWEEPS</h3>",
            "electoral_loss_message": "<h3>Fake News?</h3>",
            "no_electoral_majority_message": "<h3>DUMMY EXAMPLE RETURNS TO HELL</h3>",
            "description_as_running_mate": "<p>Curtis LeMay is some general from Ohio and who really cares bc this won't be readable in game, he loves nukes I guess</p>",
            "candidate_score": 1,
            "running_mate": true,
            "scrollable": false,
            "partner": "7"
        }
    }
];

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 26,
        "fields": {
            "candidate": 23,
            "running_mate": 26
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 27,
        "fields": {
            "candidate": 23,
            "running_mate": 27
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 28,
        "fields": {
            "candidate": 23,
            "running_mate": 28
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 29,
        "fields": {
            "candidate": 23,
            "running_mate": 29
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 30,
        "fields": {
            "candidate": 24,
            "running_mate": 30
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 31,
        "fields": {
            "candidate": 25,
            "running_mate": 31
        }
    }
];

campaignTrail_temp.opponents_default_json = [
    {
        "election": 4,
        "candidates": [
            23,
            24,
            25
        ]
    }
];

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 4,
        "candidates": [
            23,
            24,
            25
        ]
    }
];

campaignTrail_temp.modBoxTheme = {
    "header_color": "#382e26",
    "header_text_color": "#ffffff",
    "header_text_shadow": "1px 1px 2px rgba(0, 0, 0, 0.7)",
    "description_background_color": "#f6efe0",
    "description_text_color": "#1e1712",
    "main_color": "#5b534a",
    "secondary_color": "#a83424",
    "secondary_hover_color": "#85271a",
    "scrollbar_color": "#d89b28 #312821",
    "scrollbar_width": "auto",
    "image_border": "4px solid #d89b28",
    "ui_text_color": "#ffffff"
};

jet_data = {
    "headerColor": "#382e26",
    "headerTextColor": "#ffffff",
    "windowColor": "#5b534a",
    "containerColor": "#211a15",
    "innerWindowColor": "#312821",
    "innerWindowTextColor": "#ffffff",
    "descriptionWindowColor": "#f6efe0",
    "descriptionWindowTextColor": "#1e1712",
    "startButtonColor": "#a83424",
    "bannerImageUrl": "",
    "backgroundImageUrl": "https://upload.wikimedia.org/wikipedia/commons/1/13/Kansas_State_Capitol.jpg",
    "gameTitle": "1968 Landon",
    "customQuote": "\"A government is free in proportion to the rights it guarantees to the minority.\"",
    "quoteTextColor": "#f3ca66",
    "endingTextColor": "#1e1712"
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
        document.body.style.backgroundImage = `linear-gradient(rgba(33, 26, 21, 0.45), rgba(33, 26, 21, 0.62)), url("${theme.body_background}")`;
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
            #wittyquote { color: #f3ca66; }
            .game_header h2 { color: #ffffff; }

            #header {
                display: block;
                width: 100%;
                height: 300px;
                object-fit: cover;
                object-position: center 57%;
            }

            .inner_window_w_desc {
                background-color: #312821 !important;
                color: #ffffff;
            }
            .inner_window_w_desc h3, #credits {
                color: #ffffff;
            }
            .inner_window_front,
            .person_description_window,
            .election_description_window,
            .description_window_small {
                background-color: #f6efe0 !important;
                color: #1e1712;
            }
            .campaign_trail_start_emphasis {
                background-color: #a83424 !important;
                color: #ffffff !important;
            }

            #game_window {
                border-color: #d89b28;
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
                background: #e6dcc6;
                border-color: #5b534a;
                color: #1e1712;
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
                background-color: #382e26;
                border-color: #d89b28;
                color: #ffffff;
            }

            #map_container {
                background-color: #f6efe0;
                height: 30.78em;
            }

            #menu_container,
            #overall_result_container,
            #overall_result {
                background-color: #f6efe0;
                color: #1e1712;
            }

            #menu_container h3 {
                background-color: #e6dcc6;
                color: #1e1712;
            }

            #results_container .person_image {
                width: 230px;
                object-fit: cover;
                object-position: top center;
            }

            .overlay_window {
                height: auto;
            }

            .overlay_window img,
            .person_image img,
            #election_image img {
                object-fit: cover;
                object-position: top center;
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
                object-position: top center;
                flex-shrink: 0;
                margin: 0;
            }

            #running_mate_pic,
            img#running_mate_pic {
                order: 3;
                width: 13em;
                height: 14em;
                object-fit: cover;
                object-position: top center;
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
                background: #382e26 !important;
                color: #ffffff !important;
            }

            #game_window:has(#overall_results_button) table td {
                background: #f6efe0 !important;
                color: #1e1712 !important;
            }
        `;
        document.head.appendChild(style);
    }
}

corrr = "\n              <h2>The Campaign Trail</h2><font id=\"wittyquote\" size=\"4\"><em>\"A government is free in proportion to the rights it guarantees to the minority.\"</em></font>\n            ";

const theme = nct_stuff.themes[nct_stuff.selectedTheme];

theme.coloring_title     = "#382e26";
theme.coloring_window    = "#5b534a";
theme.coloring_container = "#211a15";
theme.header_image       = "https://arthive.com/res/media/img/oy800/work/814/318778@2x.jpg";
theme.body_background    = "https://upload.wikimedia.org/wikipedia/commons/1/13/Kansas_State_Capitol.jpg";

applyTheme(theme);

RecReading = true;