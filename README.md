# womble
A series of tools/addons/etc for The Campaign Trail mods.

(Any suggestions or bug reports? Send us a note [here](https://github.com/StrawberryMaster/womble/issues/new/choose)!)

## Addon notes
### Apply effects to all candidates
By default, effects in the answer global/state JSON only apply if the candidate specified in the `candidate` field *is also* the player candidate. [This snippet](./codes/apply_all_effects.js) removes that filter, allowing effects to apply to all candidates regardless of which one the player is. No other changes are needed, and it should work on any mod without any extra setup.

Note: this is *experimental* and may cause unintended consequences, so make sure to test it out before using it in a mod! It should be most useful in older mods.

### Answer swapper
The [answer swapper](./codes/answer_swapper.js) is the bread and butter for swapping answer behaviors. It exchanges which question two answers belong to, and optionally swaps their effects too. Think of it like redirecting traffic: if answer A was supposed to go to question 1, and answer B to question 2, this flips that around. The `takeEffects` parameter controls whether all the associated scoring/feedback also gets swapped.

Example:
```javascript
// swap answer PKs 8325 and 8549, along with their effects
answerSwapper(8325, 8549, true);

// if applesauce is greater than 2, AND
// you're on question 4, then swap answer 8325 with 8549
if (e.question_number === 5 && applesauce > 2) {
    answerSwapper(8325, 8549, true);
}

// swap answer PKs 8325 and 8549, but keep their effects the same
answerSwapper(8325, 8549, false);
```

### Anti-cheat system
The [anti-cheat system](./codes/anti_cheat.js), originally made for [TCT.net](https://thecampaigntrail.net/), is a simple tool for disabling console cheats, the benefit checker, cheat menus, and autoplay. You are able to configure which features to disable or enable, by setting the corresponding fields in the `disableConfig` object to `true` or `false`.

By default, all features are disabled. The example below disables all features except autoplay.
```javascript
const disableConfig = {
  console: false,
  benefit: false,
  cheatMenu: false,
  autoplay: true
};
```

### Banner changer
The [banner changer](./codes/banner_changer.js), as seen in *Moonbeam*, is a simple tool for changing the candidate banner logos. It includes a single function, `changeImage()`, which takes an image URL as an argument and updates the banner logo to that image. For example:

```javascript
changeImage("https://i.imgur.com/A1674e8.png");
```

Ideally, it should be used within the `cyoAdventure` function of a mod, but can be used anywhere. Second example:

```javascript
if (e.running_mate_last_name === "Gephardt") {
    changeImage("https://i.imgur.com/BHzPf4K.png");
}
```

### Candidate blocker
[`candidateBlocker`](./codes/candidate_blocker.js) is a simple tool for blocking candidates from being selected in the election. It includes a mutation observer that listens for changes to the game window and automatically removes the Continue button from being chosen when a "bad" candidate (that is, a candidate that is unavailable to play) is selected. `BAD_CANDIDATE_IDS` defines the list of candidate IDs that are considered "bad" and should be blocked, while `RESET_CANDIDATE_ID` defines the player candidate, and so the observer's effects will not apply to them.

For example, this (tested on 2012 Redux) shows Romney unable to be selected:
![Candidate blocker example](./images/candidate_blocker.png)

### Candidate remover/restorer
[`candidateRemover`](./codes/candidate_remover-restorer.js) is a tool for removing candidates from the election, and optionally restoring them later, as first shown in *2012: Obamanation*, where it is possible for Joe Lieberman to withdraw in favor of Clint Eastwood, with Eastwood taking over his support. It includes both `removeCandidate()` and `restoreCandidate()`. For a quick cheat-sheet:

#### removeCandidate
- `removeCandidate(301);` - removes candidate 301, distributes their votes proportionally among the other candidate
- `removeCandidate(301, { touch: 'both' });` - same as above, but overwrites existing polls (and so shows immediately on the map)
- `removeCandidate(301, { mode: 'toCandidate', target: 300, touch: 'both' });` removes candidate 301, gives their voteshare to candidate 300
- `removeCandidate(301, { mode: 'weights', weights: { 302: 3, 303: 1 }, touch: 'final' });` - removes candidate 301, distributes their voteshare 75% to candidate 302 and 25% to 303, if both are present in-state

#### restoreCandidate
- `restoreCandidate(301, { touch: 'both' });` - restores candidate 301. I missed them
- `restoreCandidate(301, { touch: 'final' });` - restores 301, *but* only makes them appear at the final results

### Candidate renamer
[`candidateRenamer`](./codes/candidate_renamer.js) is a tool for renaming candidates on the election map and results pages. It includes a single function, `getTargetName()`, which returns the correct name for a given state abbreviation. Although it works automatically, you can also use it to override the default name for a given state. In the example below, a candidate globally named "Ted Kennedy" is referred to, in the final results table, as "Edward Kennedy" in Massachusetts and Oregon, but as "Teddy Kennedy" elsewhere.

You may need to replace all instances of "Ted Kennedy" with the name your character uses and "Teddy Kennedy" with the name you want.

### Change turnout
The [change turnout](./codes/changeturnout.js) function is a simple tool for changing the turnout of a state or the overall turnout of the election. It includes a single function, `changeTurnout()`, which takes a percentage as an argument and updates the turnout to that percentage. For example:
```javascript
changeTurnout(1.15, "CA"); // increases turnout in California by 15%

changeTurnout(0.80, 133); // decreases turnout in South Carolina (pk 133) by 20%

// as shown on TTNW:
if (eminence > 8) {
    changeTurnout(0.60); // nationwide turnout slashed by 40%
} else if (eminence > 6) {
    changeTurnout(0.80); // nationwide turnout slashed by 20%
} else {
    changeTurnout(0.90); // nationwide turnout dips by 10%
}

// here, drops turnout by 30% across the Gulf states
const gulfStates = ["FL", "AL", "MS", "LA", "TX"];

gulfStates.forEach(state => {
    changeTurnout(0.70, state);
});
```

### "Continue" button editor
The [continue button editor](./codes/continue_button_editor.js) is a simple tool for changing the text of the "Continue" button that appears after booting up a mod. You need to replace the text content of the button with your desired text. For example:
```javascript
electionBtn.innerHTML = "Your text here";
```

### "Click here to begin!" button editor
The [click here to begin button editor](./codes/startscreen_button_editor.js) works just like the editor above, but it replaces the "Click here to begin!" button that appears on the title screen of a mod. You need to replace the text content of the button with your desired text. For example:
```javascript
gameStart.innerHTML = "Your text here";
```

### Candidate label editor
The [candidate label editor](./codes/startscreen_label_editor.js), used in *The Apple Trail*, is a tool for changing the labels of candidates at their introduction screens. It lets you define individual labels for candidates and running mates separately, alllowing for those you don't want to be hidden. For example:

```javascript
e.CandLabel1 = "Candidate";
e.CandLabel2 = "Affiliation";
e.CandLabel3 = "Residence";

e.RMLabel1 = "Running Mate";
e.RMLabel2 = "";
e.RMLabel3 = "Leader's Riding";
```

leads to:
![Example 1](./images/SLE_example.png) ![Example 2](./images/SLE_example2.png)

### County map viewer
This [county map viewer](./codes/county_map_viewer.js), first seen in *The Major Leagues*, allows you to view county-level election results on a map. It is fairly accurate compared to the game results, and allows you to see margins, vote totals, shifts, and even redraw the states for your own liking!

For best usage, change the values of `CURRENT_YEAR` and `HISTORICAL_YEAR` in the code to match the election of your choice *and* the previous election you want to compare it to. For example, if you want to compare the 2020 election to the 2016 election, set `CURRENT_YEAR` to `2020` and `HISTORICAL_YEAR` to `2016`.

Note that, as of now, the county map viewer works best with election results from 1900 onwards, although results all the way back to 1824 are available. (The Precincts tab supports election results from 2008 onwards, while the Districts tab includes districts from the 63rd Congress (1912) onwards.)

![County map viewer](./images/county_map_viewer.png)

### Data visualizer
This [data visualizer](./codes/data_visualizer.js), first seen in *Little Big Man*, is a tool that enhances the existing post-election night visualization experience by including a tab with several map viewing options, letting you see margins, state stances, candidate stances, and see how much a swing, combination, or head-to-head battle between candidates could've changed the outcome.

![Data visualizer](./images/data_visualizer.jpeg)

### Dynamic election night
This [dynamic election night](./codes/dynamic_election_night.js) feature, first shown in *Little Big Man* is a tool that enhances the existing election night experience by displaying different margins for states until they are called, allowing for a more dynamic and engaging election night. It also includes a special clock to show the time the state gets called, and the ability to see the ongoing vote count.

![Election night](./images/election_night.jpeg)

### Election night song
The [election night song](./codes/election_night_song.js) changes the election night song to a custom one. To customize this, you can update the song details in the code below. This snippet should work on music players based off the *W.* and *American Carnage* player codes (including the music players listed here).
```javascript
const electionPlaylist = new Playlist();
const electionSong = new Song(
  "Mishima/Closing",
  "Kronos Quartet",
  "https://lh3.googleusercontent.com/hZaa-nr_sc1OyI9az-Q4l3dsn_riLbmr4kXSoGNypEv2wmOuOnEQoGDc3mmqrhuU2m1WedR52fVNcEkA=w544-h544-s-l90-rj",
  "https://file.garden/aNtAfG887DiA_7lO/2028AOC/mishimaclosing.m4a"
);
electionPlaylist.addSong(electionSong);
changePlaylist(electionPlaylist);
```

### Ending song caller
The [ending song caller](./codes/ending_song_caller.js) is a simple constant that allows for playing the ending song after the election is over. It includes a single function, `playEndingSong()`, which takes the song title, artist, cover URL, and audio URL as arguments and plays the song. For example:
```javascript
playEndingSong(
        "songname",
        "artistname",
        "songcover",
        "songURL"
    );
```

### Feedback updater
The [feedback updater](./codes/feedback_updater.js) is a tool for changing the feedback text that appears after answering a question. It includes a single function, `updateFeedback()`, which takes a string as an argument and updates the feedback text to that string. Note it supports both answer PKs and feedback PKs. For example:
```javascript

// update feedback for answer PK 8325
updateFeedback(8325, "Your custom feedback text here");

// update feedback for feedback PK 5000
updateFeedback(5000, "Your custom feedback text here");

// if player selects answer 2500 or 2501, update feedback
if ([2500, 2501].includes(ans)) {
    updateFeedback(3952, "This is not the feedback you think it is.");
}
```

### Force candidate on tables
The [force candidate on tables](./codes/force_candidate.js) feature allows a candidate to be forced onto a table, even if they are not on the state's ballot/end up with 0% of the popular vote. It was made for the 1892 scenario on TCT.net, but can be used anywhere.

![Force candidate on tables](./images/force_candidate.png)

### Guide menu
Similar to the NovaTCT Guide Menu, the [guide menu](./codes/guide_menu.js) has received a new design and other fixes so that it would allow for easier copy and pasting of guides (in particular for updates on The Wiki Trail). It also allows for pasting a guide into it, and highlighting its answers throughout your gameplay.
![Guide menu](./images/guide_menu.png)

### Multiplayer feature
The [multiplayer](./codes/multiplayer.js) feature allows for multiplayer functionality in *Campaign Trail Showcase*. Based on the original code from [The New Campaign Trail MP](https://github.com/Mrcinemazo9nn/The-New-Campaign-Trail-MP) by [Mrcinemazo9nn](https://github.com/Mrcinemazo9nn), though with modifications made to work on CTS.

Unlike the original code, this version is built on WebRTC (Web Real-Time Communication), which allows two browsers to communicate directly with each other without requiring a dedicated game server. Before a WebRTC connection can be established, the browsers must exchange connection information through a process known as signaling. Normally, this is handled by a signaling server. Here though, we use [ntfy.sh](https://ntfy.sh), a free public publish/subscribe service, to facilitate the exchange of connection metadata. The host publishes its connection data to a unique topic (`tct-p2p-[RoomCode]`), while the guest subscribes to that topic using Server-Sent Events (SSE). Once the WebRTC handshake is complete and the peer connection is established, the ntfy.sh signaling channel is closed and all further communication occurs exclusively through a private `RTCDataChannel` (`tct_multiplayer`).

Notably, it works on both the mods on that site and also on custom/local mods saved by the user (as long as the other user also has the local mod installed). Note that not all mods are compatible with multiplayer, particularly mods with only one side.

**How to use**: both the host and player need to paste the multiplayer code into their browser console. (It can be opened using Ctrl + Shift + J on Windows/Linux or Cmd + Option + J on Mac.) After pasting the code, you should click on the "Play Online" button that appears on the title screen of the mod. This will open a prompt where you can either create a room as the host or join an existing room as a guest.

![Multiplayer feature](./images/multiplayer_feature.jpeg)

### Polling blackout
The [polling blackout](./codes/polling_blackout.js) disables the map view from a specific question onwards, similar to a Polling Blackout feature used in mods like *Y. of Korea*. (The version used here is an observer-less version made for *2028: An Old Cycle*.) To customize this, you can update the question number in the code by updating to the question number you want the blackout to start from.
```javascript
function isBlackoutPeriod() {
  return e.question_number > 22; // blackout will start after answering question 23
}
```

You can also change the text of the blackout message, or the hover text of the map view button, by editing below:
```javascript
mapButton.innerHTML = "Polling Blackout Period";
mapButton.title = "It's all so hazy.";
```

### Polling graph
The [polling graph](./codes/polling_graph.js), shown in *The Major Leagues*, is a tool for visualizing the results of a playthrough. It adds a graph right next to the results table that shows each candidate's % and electoral votes (if applicable) at the start of each question, including the final results. For convenience, this version has been adjusted so that it will not replace the historical results table.

![Polling graph](./images/polling_graph.png)

### Question counter
The [question counter](./codes/question_counter.js) is a tool for customizing the question counter text in the progress bar header. Inside it, you can define a mapping of question PKs to custom route names, or rather, the text that should be displayed for each question. For example:
```javascript
const routeNames = {
  1200: "Pocket Dimension Route",
  1201: "Electric Boogaloo Route",
  1202: "example",
};
```

means that the question counter will display "Pocket Dimension Route" for question PK 1200, "Electric Boogaloo Route" for question PK 1201, and "example" for question PK 1202. It can, however, be very useful for e.g. using dates instead of labels for the questions.

### Portrait switcher
The [portrait switcher](./codes/portrait_switcher.js) allows you to switch a candidate's portrait for every question, as it works in *A Billionaire, A Revolutionary*. Make sure to replace `imgA` with the candidate image and `imgB` with the running mate image, though.

### Question swapper
The [question swapper](./codes/question_swapper.js) is a tool for swapping the order of questions in a mod. It includes a single function, `questionSwapper()`, which takes two question numbers as arguments and swaps their order. For example:
```javascript
// swap question PKs 100 and 150
questionSwapper(100, 150);

// if player is on question 5 + answered the answer with PK 2500, then
// swap question PKs 100 and 150
if (e.question_number === 4 && ans === 2500) {
    questionSwapper(100, 150);
}
```

### Running mate skipper
The [running mate skipper](./codes/running_mate_skipper.js) is allows you to skipping the running mate screen in a mod. It's as simple as that, and can be very useful in mods where the running mate is only selected later during gameplay. After selecting a candidate, it will skip you to the game difficulty screen, and you'll be unable to see your running mate there (even with keyboard shortcuts, as some older tools do).

### State highlighter
The [state highlighter](./codes/state_highlighter.js) feature, first seen in *2025 New Jersey Governor Election*, does exactly what you'd expect: it highlights a state when you hover over it. For example, in the image below, South Dakota is colored differently from the rest.
![State highlighter](./images/state_highlighter.png)

### Temporary song easter egg
In *All The Way*, clicking candidate/running mate images a total of six (6) times unlocks a new song in the music player. This is the [temporary song easter egg](./codes/song_easteregg.js) feature; here, we have a cleaned up version that lets it work in the players shown here. To customize it, you need to replace the image link that will trigger the songs, and also the song data you want, as shown here:
```javascript
  "https://i.imgur.com/kyGgGv1.gif": new Song(
    "68 Nixon",
    "The Chad Mitchell Trio",
    "https://i.imgur.com/qCeXoEF.png",
    "https://audio.jukehost.co.uk/GbUjVZl2OLsFKuDCDtXqtRYyx1SVm3Sy"
  ),
``` 

See example:
![ATW easter egg](./images/song_easteregg.png)

### Tooltips
[Tooltips](./codes/tooltips.js) were first introduced in 2021DE (the Germany mod) by Nina (see her original tooltip guide [here](https://strawberrymaster.github.io/womble/codes/cyoa/index.html#post1)) and have made appearances in different forms in several other mods. They are especially useful to give the players more context into some of its names, characters, events, and other useful information they may want to know.

The code here is a revised version of one first seen in The Major Leagues, which keeps the tooltip code into one easy-to-copy snippet, compared to the original version (which sometimes would be split into the code 1 and 2, or would fail to work when some questions were switched/replaced). The tooltips can also be easily customized. See example:
![Tooltips](./images/tooltips.png)

### Two-party preferred system
The [two-party preferred system](./codes/two-party_preferred.js) feature allows you to view the two-party preferred (TPP) results of an election, especially useful for Australian mods. It takes the votes of all candidates and redistributes them to the two main parties based on their preferences. This is useful for analyzing the results of an election and understanding how the votes were distributed.

See example on 2010 Australia:
![Two-party preferred system](./images/two-candidatepreferred.png)

### Two-round system
This is a basic implementation of a [two-round system](./codes/two-round_system.js) feature. It takes you to election night at a certain question. If you are above 50%, you win. If you aren't but qualify for a runoff, then it goes to a runoff (by continuing the questions), and if not, it ends the game. *Very experimental!*

### Volatility feature
The [volatility applier](./codes/volatility_applier.js) snippet, as seen in *1992: Moonbeam*, applies volatility to global multipliers in the answer score global JSON. In other words, it randomly adjusts the values of global multipliers to introduce volatility into the scoring process, increasing the unpredictability of your answers.

For an individual answer, you can set a manual volatility value by creating a `volatility_range` property in your desired answer score. For example:

```json
{
        "model": "campaign_trail.answer_score_global",
        "pk": 15000,
        "fields": {
            "answer": 2000,
            "candidate": 78,
            "affected_candidate": 77,
            "global_multiplier": 0.005,
            "volatility_range": [0.0005, 0.0009]
        }
    },
```
This will set a volatility range of 0.0005 to 0.0009 for that answer, meaning the global multipliers will be randomly adjusted within that range. If no volatility range is set for an answer, it will generate max and min volatility values based on the global multiplier value.

### VP table
The [VP table](./codes/vp_table.js) is a tool for displaying the election's running mates in the election results table, alongside the actual candidates. Within the VP table code (shown here is one from Obamanation), you can set each character and their VPs inside `window.vpTable`. (You can also use `vpName` to set the player's running mate name, if it changes.) The same thing can be done with `vpTableHistorical` for the historical results of the election.

For example, the Obamanation results tables: ![Obamanation VP table](./images/vp_table.png)

### 3D map effect
*Very experimental*, but [this snippet](./codes/three_dee_effect.js) adds a 3D effect to the election night map view by applying a CSS transform to the map container.

----

## Music players
If the credits/attribution for the music players here is inaccurate, please contact me so I can update it. All credit goes to the original creators of the players, so please preserve the annotations in the source code so that everyone is properly credited. Note that, for some lesser used players, you may 
still have to ask the original creators for permission to use/modify the players.

### A Billionaire, A Revolutionary player
A modified version of the YouTube-powered music player use in *A Billionaire, A Revolutionary*, with shuffle/repeat/volume controls. See source [here](./players/abar_player.js).
![A Billionaire, A Revolutionary player](./images/abar_player.png)

### A Lifetime of This player
The YouTube-powered music player shown in the mod *2016: A Lifetime of This*, built on top of the *W.* player code. See source [here](./players/alot_player.js).
![A Lifetime of This player](./images/alot_player.png)

### All The Way player
The radio-themed player shown in the mod *1968: All The Way*. Shown here is a modified version of the player with some optimizations/cleanups and a more readable progress/volume bar. See source [here](./players/atw_player.js).
![All The Way player](./images/atw_player.png)

### American Carnage/Infinite Carnage player
The Spotify-themed music player shown in the mod *American Carnage*. Shown here is a modified version that was initially made for *2028: An Old Cycle*, with fixed icons, but went unused. See source [here](./players/ac_player.js).
![American Carnage player](./images/ac_player.png)

The version of the player shown in the American Carnage expansion *Infinite Carnage* can be seen below. See source [here](./players/ic_player.js).
![Infinite Carnage player](./images/ic_player.png)

We also have this alternative version of the player. I'm not sure which mod or mockup it was made for, but we did some adjustments to it. See source [here](./players/acalt_player.js).
![American Carnage alt player](./images/acalt_player.png)

### An Old Cycle player
Also a Spotify-themed music player, this was made for *2028: An Old Cycle*. See source [here](./players/aoc_player.js).
![An Old Cycle player](./images/aoc_player.png)

### Biden '08 player
A Windows Media Player-themed music player, shown in the mod *Biden '08*. Shown here is a modified version of the player with its Windows 7 volume bar theme included, and also the ability to click on the progress bar to seek. See source [here](./players/biden_player.js).
![Biden '08 player](./images/biden_player.png)

### Bob's Macarena player
A Windows Media Player-themed music player, shown in the mod *Bob's Macarena* (Service Pack 2). Shown here is a modified version of the player with the ability to click on the progress bar to seek, plus some of its theming elements. See source [here](./players/bm_player.js).
![Bob's Macarena player](./images/bm_player.jpeg)

Similarly, this one is a recreation of the first version made for the release version of the same mod (labeled as ArmyTwoPointOh's Music Player). See source [here](./players/bmalt_player.js).
![Bob's Macarena alt player](./images/bmalt_player.jpeg)

### Contract With America player
A music player with a design inspired by the 1990s-era music players, shown in the mod *1996: Contract With America*. Shown here is a somewhat more standardized version of the player. See source [here](./players/cwa_player.js).
![Contract With America player](./images/cwa_player.png)

### Duke player
The late 80s/early 90s-era music player, shown in the mod *Duke*. Fun fact: it's actually a modified version of the music player used in the *Y. of Korea* mod. See source [here](./players/duke_player.js).
![Duke player](./images/duke_player.png)

### Final Cut player
This 1980s music player was shown in the announcement post for the mod *Final Cut*. It's very similar to the *All The Way* player and was likely built on top of it; this recreation maintains the same functionality and design elements. See source [here](./players/fc_player.js).
![Final Cut player](./images/fc_player.png)

### Forward Not Back player
This music player was shown in the sneak peeks/demo for the mod *2005 UK: Forward Not Back*. It's essentially identical to the music player from *W.* and *Four More Years*, but with a different background color, icons, and here, progress bar colors. See source [here](./players/fnb_player.js).
![Forward Not Back player](./images/fnb_player.jpeg)

### Happy Days Are Here Again! player
This old radio-like music player can be seen in the mod *1932: Happy Days Are Here Again!*, and a series of other pre-1960 mods. See source [here](./players/old_player.js).
![Happy Days Are Here Again! player](./images/old_player.png)

### Hope player
This other 1990s radio-like music player can be seen in the mod *Hope*. The version here includes the secondary (live) playlist available by default. See source [here](./players/hope_player.js).
![Hope player](./images/hope_player.png)

### Icarus player
Another Windows Media Player-themed music player, this music player was made for *2008: Icarus*. Shown here is a somewhat more standardized version of the player with fixed icons. See source [here](./players/icarus_player.js).
![Icarus player](./images/icarus_player.png)

### Little Big Man player
The YouTube-powered music player shown in the mod *2012: Little Big Man*, which was built on top of the *A Lifetime of This* player code. See source [here](./players/lbm_player.js).
![Little Big Man player](./images/lbm_player.png)

### March on Washington player
Very similar to the *Happy Days Are Here Again!* player, this music player was shown in the mod *1936: March on Washington*. See source [here](./players/mow_player.js).
![March on Washington player](./images/mow_player.jpeg)

### Moonbeam player
This is the Sony Walkman-like music player shown in the mod *1992: Moonbeam*, standardized to fit in with the other players/functions here. See source [here](./players/moonbeam_player.js).
![Moonbeam player](./images/moonbeam_player.png)

### More Than Ever/Good For Me player
This is the tape recorder-like music player shown in *1972: More Than Ever*, and also in *1976: Year Zero*, and reportedly made by Thatchmaster. Shown here is a modified version of the player with some optimizations. See source [here](./players/mte_player.js).
![More Than Ever player](./images/mte_player.png)

The *Good For Me* player, a slightly modified version of the More Than Ever player, is also shown here. See source [here](./players/gfm_player.js).
![Good For Me player](./images/gfm_player.png)

### No More Maga player
This is a modified version of the music player used in the mod *2024: No More Maga*. Shown here is a modified version of the player with a lower initial volume and other minor optimizations. See source [here](./players/nmmaga_player.js).
![No More Maga player](./images/nmmaga_player.png)

Alternatively, here is a Spotify-themed version of the player for that same mod. See source [here](./players/nmmaga_alt_player.js).
![No More Maga alt player](./images/nmmaga_alt_player.png)

### Obamanation player
The Windows Media Center-themed player seen in the Deluxe edition of *2012: Obamanation*. See source [here](./players/obn_player.js).
![Obamanation player](./images/obn_player.png)

Similarly, the Windows Media Player-themed player from the original release can be seen [here](./players/obnalt_player.js).
![Obamanation alt player](./images/obnalt_player.png)

### Project 2024 player
Not the real player, but a loosely faithful recreation of the music player shown in the first couple of *Project 2024* sneak peeks, built on top of the *American Carnage* player. See source [here](./players/p24_player.js).
![Project 2024 player](./images/p24_player.png)

An alternative version of the music player from February 2026 sneak peeks can be seen [here](./players/p24alt_player.js).
![Project 2024 alt player](./images/p24alt_player.jpeg)

### ROC player
This is a modified version of the player used in *2000 ROC Redux* and other mods in the ROC series, with some optimizations and positioning fixes so it aligns with other players' layouts. See source [here](./players/roc_player.js).
![ROC player](./images/roc_player.png)

### Ross for Boss player
This radio-themed music player was shown in the mod *1992: Ross for Boss*, replacing the original player (which was from *No More Maga*). See source [here](./players/rfb_player.js).
![Ross for Boss player](./images/rfb_player.jpeg)

### Sundance player
The iPod-inspired music player for the *Sundance 2008* mod. Shown here is a modified version of the player with some standardizations and album art included. See source [here](./players/sundance_player.js).
![Sundance player](./images/sundance_player.png)

### The Apple Trail player
This simpler player, used on *The Apple Trail*, is a modified version of the *2000N* player made by DecstarG.  See source [here](./players/tat_player.js).
![The Apple Trail player](./images/tat_player.png)

### The Major Leagues player
The YouTube-powered music player shown in the mod *2000: The Major Leagues*, which was built on top of the *A Lifetime of This* player code. See source [here](./players/tml_player.js).
![The Major Leagues player](./images/tml_player.png)

### Things That Never Were player
The vinyl-esque music player shown in *Things That Never Were*. Shown here is a modified version of the player with the ability to switch playlists by clicking on the album art, and some optimizations. See source [here](./players/ttnw_player.js).
![TTNW player](./images/ttnw_player.png)

### W. player
The Windows Music Player-esque music player shown in the mods *W.* and *2004: Four More Wars*. Shown here is a modified version of the player with its Windows XP progress bar and volume control themes included, and also the ability to click on the progress bar to seek. See source [here](./players/w_player.js).
![W. player](./images/w_player.png)

### Y. of Korea player
This is a music player shown in the mod *Y. of Korea*. The *Duke* player was built on top of this one. See source [here](./players/yok_player.js).
![Y. of Korea player](./images/yok_player.jpeg)


#### Other players
##### Apple/Macintosh players
This Apple-themed music player was reportedly made by Thatchmaster and used in *Vice*. See source [here](./players/apple_player.js).
![Apple player](./images/apple_player.png)

Another player, this time a Macintosh player, is a redesigned version based off a player made by HouseyHouse for a *1996: A New Age* mod mockup. See source [here](./players/mac_player.js).
![Mac player](./images/mac_player.jpeg)

##### Denon player
Based off a Denon DCP-30 CD player, this was initially made for *1992: Moonbeam* but was ultimately unused, with the Walkman player seen above taking its place. See source [here](./players/denon_player.js).
![Denon player](./images/denon_player.png)

##### Flowers in Their Nightmare player
This music player is themed after the Technics SL-1210MK5 turntable, and is a loosely faithful recreation of the music player made for the unreleased George McGovern presidency simulator *Flowers in Their Nightmare*. See source [here](./players/fitn_player.js).
![Flowers in Their Nightmare player](./images/fitn_player.png)

#### Frutiger Aero player
Inspired by the Frutiger Aero aesthetic, this is a recreation of a player shown in the *[Get It BiDone](https://www.reddit.com/r/imaginaryelections/s/qjRdPA9CIa)* mockup. See source [here](./players/frutiger_player.js).
![Frutiger Aero player](./images/frutiger_player.jpeg)

##### More Perfect Union player
This music player is themed after the QFX cassette deck, and is a loosely faithful recreation of the music player made for the unreleased 1984 mod *More Perfect Union*. **Note: very experimental!** See source [here](./players/mpu_player.js).
![More Perfect Union player](./images/mpu_player.png)

##### QuickTime player
Based off the QuickTime player, this was initially made for *2019 DOTP*, meant to be a remake of the *2019 North Korea* scenario. See source [here](./players/quicktime_player.js).
![QuickTime player](./images/quicktime_player.png)

##### Quinto player
This was made for the unreleased Dan Quayle presidency simulator *Quaylee*, on top of the underlying code for the player used for *Moonbeam*. See source [here](./players/quinto_player.js).
![Quinto player](./images/quinto_player.png)

##### Razistorija player
With the design of an older radio player, this is a modified version of the music player used in *2012: Razistorija*. Playlist switching, if available, can be done by double-clicking on the song cover. See source [here](./players/razistorija_player.js).
![Razistorija player](./images/razistorija_player.jpeg)

##### SoundCloud player
A SoundCloud-themed music player, this was one of the ideas briefly considered for *A Lifetime of This* before the YouTube-like music player was used instead. See source [here](./players/soundcloud_player.js).
![SoundCloud player](./images/soundcloud_player.png)

##### They'll Love Me When I'm Dead player
Similar to the *Things That Never Were* player (in fact, this was built on top of it!), this is a vaguely faithful recreation of the *They'll Love Me When I'm Dead* mod's music player, shown in its sneak peeks. See source [here](./players/tlmwid_player.js).
![They'll Love Me When I'm Dead player](./images/tlmwid_player.png)

##### 90s players
Pretty much a generic music player with a slight 90s theme. Came from [this Reddit post](https://www.reddit.com/r/thecampaigntrail/comments/1tphs8t/comment/oob655a/) by No-Creme1061. See source [here](./players/noughties_player.js).
![90s player](./images/noughties_player.jpeg)

Another dark-themed 90s player, this is a redesigned version based off a player made by HouseyHouse for a *Perpetual American Terror* mod mockup, shared to us by C0SMO. See source [here](./players/noughtiesalt_player.js).
![90s alt player](./images/noughtiesalt_player.jpeg)

This other Windows Media Player-themed 90s player is a loose recreation of one shown in the unreleased mod *Red Dusk 2000: Quayle's America*. See source [here](./players/noughtiesalt2_player.js).
![90s alt 2 player](./images/noughtiesalt2_player.jpeg)

And this other, smaller, more compactt player is a loose recreation of one shown in the mockup *1992+*. See source [here](./players/92plus_player.js).
![1992+ player](./images/92plus_player.jpeg)

----

# Mod notes
Mods listed here are in various stages of development, and may be incomplete or buggy. Some may be intended for private use, but are being shared here for the sake of open-source-ness and preservation. Finally, a few others were canceled before they were finished, but are being shared here for the sake of "what could have been", or are here after being removed from the CTS mod gallery.

I do not own the content in these mods (unless otherwise specified), and am not responsible for any of it. All credit goes to the original creators. If you are the creator or responsible for any of the content in these mods and would like it removed, please contact me so I can take it down.

See [the mods folder](./mods) for the full list of mods.

## 1900 Dewey
This is a patched version of the original *1900 Dewey* mod on NCT, with image fixes and some design improvements. Code can be found [here](./mods/restored/1900%20Dewey_init.js) (Code 1) and [here](./mods/restored/1900%20Dewey_DeweyStevenson.js). See example:
![1900 Dewey](./images/1900%20Dewey.png)

## 1952T
This is a patched version of the original *1952T* mod on NCT, with fixed images and other minor design improvements. Codes can be found [here](./mods/restored/1952T_init.js) (Code 1) and [here](./mods/restored/1952T_TrumanBarkley.js) (Code 2). See example:
![1952T](./images/1952T.png)

## 1964 Scoop
This is a patched version of the original *1964 Scoop* mod on NCT and CTS. It includes, alongside image patches (including some original images recovered by HelloLyndon), it also includes a new music player and other minor design improvements. Codes can be found [here](./mods/restored/1964Scoop_init.js) (Code 1) and [here](./mods/restored/1964Scoop_JacksonConnally.js) (Code 2). See example:
![1964Scoop](./images/1964Scoop.png)

## 1976Preach
This is a patched version of the original *1976Preach* mod on NCT, with the addition of the Udall and Jackson sides (from the original repo but not on NCT) and a brand new Glenn side, with fixed images and other minor design improvements. Codes can be found [here](./mods/restored/1976Preach_init.js) (Code 1) and [here](./mods/restored/1976Preach_ChurchCarter.js) (Code 2). See example:
![1976Preach](./images/1976Preach.png)

## 1988 Iran Contra
This is a patched version of the original *1988 Iran Contra* mod on NCT, with fixed images, a new music player, third-party candidates, and other minor design improvements. Codes can be found [here](./mods/restored/1988IranContra_init.js) (Code 1) and [here](./mods/restored/1988IranContra_WrightSarbanes.js) (Code 2). See example:
![1988 Iran Contra](./images/1988IranContra.png)

## 1993
This is a patched version of the original *1993* mod on NCT, with a new start screen and other improvements. Code can be found [here](./mods/restored/1993_init.js). See example:
![1993](./images/1993.png)

## 2000N
This is a patched version of the original *2000N* mod by DecstarG, with a music player and new design. Codes can be found [here](./mods/restored/2000N_init.js) (Code 1) and here (Code 2), for [Nunn](./mods/restored/2000N_NunnBreaux.js) and [Specter](./mods/restored/2000N_SpecterWeld.js). See example:
![2000N](./images/2000N.png)

## 2004 Joementum
This is a patched version of the original *2004: I've Got The Joementum!* mod on CTS, with image fixes and some design improvements, including a new music player. Part of this was built upon a version made by metheguy, who is credited in the further reading. Do note some images are still broken, as the original ones have since went down. Code can be found [here](./mods/restored/2004Joementum_init.js) (Code 1) and [here](./mods/restored/2004Joementum_LiebermanLandrieu.js). See example:
![2004 Joementum](./images/2004%20Joementum.png)

## 2008 Melly Deluxe
This is a patched version of the original *2008 Melly* mod on CTS, which we have appropriately titled *Melly 2008 Deluxe*. It includes design improvements, a brand new music player, patched margins, and restored two unused running mates in the game's code. (A third one went unused due to it lacking an image.) Code can be found [here](./mods/restored/2008%20Melly_init.js)  (Code 1) and [here](./mods/restored/2008%20Melly_YoungAnderson.js). See example:
![2008 Melly](./images/2008Melly.png)

## 2019NK
This is a patched version of the original *2019NK* mod on NCT, with fixed images and other minor design improvements. Codes can be found [here](./mods/restored/2019NK_init.js) (Code 1) and [here](./mods/restored/2019NK_FrontJong-un.js) (Code 2). See example:
![2019NK](./images/2019NK.png)

## American Nihilism
This is a patched version of the original *American Nihilism* mod by chezburger, with a music player and slightly new design. Codes can be found [here](./mods/2012%20-%20American%20Nihilism_init.js) (Code 1) and [here](./mods/2012%20-%20American%20Nihilism_RomneyRubio.js) (Code 2). See example:
![American Nihilism](./images/americannihilism.png)

## But A Man
This is a patched version of the mod *But A Man* with some extra fixes for the mod, primarily readability improvements to the question/tooltip text and some optimizations. Codes can be found [here](./mods/1972%20-%20But%20A%20Man_init.js) (Code 1) and [here](./mods/1972%20-%20But%20A%20Man_HumphreyMuskie.js) (Code 2). See example:
![But A Man](./images/butaman.png)

## Our Revolution
This is a patched version with a couple of extra fixes for the mod, primarily in the economic mechanics, but also including some bug fixes, several optimizations, other UI changes, a brand new soundtrack and a revamped Game Stats design. Codes can be found [here](./mods/2024%20-%20Our%20Revolution_init.js) (Code 1) and [here](./mods/2024%20-%20Our%20Revolution_SandersHarris.js) (Code 2). See example:
![Our Revolution](./images/ourrevolution.jpeg)

## TCT.net: the very best of
This is a compilation of the mods seen in [thecampaigntrail.net](https://thecampaigntrail.net), extracted and compressed so that you are able to play several of its scenarios at once! Included here are 1996, 1984, 1980, 1972, 1964, 1956, 1940, 1932, 1908, 1892, 1888, 1884, 1876, 1872, 1828, 1800, and 1788. Included as well is a brief patch that should let issue effects for other candidates work on either side.

As of now, the 2008 and 2004 mods are not not included due to their very minimal changes in comparison to their original counterparts (aside from image changes). They may be added in the future if there are significant changes.

Code 1 can be found [here](./mods/TCTdotnet_code1.js), and the Code 2 can be found [here](./mods/TCTdotnet_code2.min.js). Note that because of the size of the code 2, the version above is minified.. If you wish to inspect the code 2 for other mods, or want to try your hand at importing the uncompressed file, it can be found [here](./mods/TCTdotnet_code2.js).

The alternative history scenarios on that same site (1968a and 1920a) can be found separately, with the Code 1 [here](./mods/TCTdotnet_althist_code1.js) and the Code 2 [here](./mods/TCTdotnet_althist_code2.js). (See minified versions [here](./mods/TCTdotnet_althist_code2.min.js)).

![TCT.net](./images/tctdotnet.png)

## Year Zero
This is a patched version of the mod *1976: Year Zero*, with some optimizations to the candidate loading screen + the music player, which will now fit on laptops and smaller screens. See code [here](./mods/1976%20-%20Year%20Zero_init.js). See example:
![Year Zero](./images/yearzero.png)

# Mod notes
Mods listed here are in various stages of development, and may be incomplete or buggy. Some may be intended for private use, but are being shared here for the sake of open-source-ness and preservation. Finally, a few others were canceled before they were finished, but are being shared here for the sake of "what could have been", or are here after being removed from the CTS mod gallery.

I do not own the content in these mods (unless otherwise specified), and am not responsible for any of it. All credit goes to the original creators. If you are the creator or responsible for any of the content in these mods and would like it removed, please contact me so I can take it down.

See [the mods folder](./mods) for the full list of mods.

## Patched mods & compilations
### 1900 Dewey
This is a patched version of the original *1900 Dewey* mod on NCT, with image fixes and some design improvements. Code can be found [here](./mods/restored/1900%20Dewey_init.js) (Code 1) and [here](./mods/restored/1900%20Dewey_DeweyStevenson.js). See example:
![1900 Dewey](./images/1900%20Dewey.png)

### 1952T
This is a patched version of the original *1952T* mod on NCT, with fixed images and other minor design improvements. Codes can be found [here](./mods/restored/1952T_init.js) (Code 1) and [here](./mods/restored/1952T_TrumanBarkley.js) (Code 2). See example:
![1952T](./images/1952T.png)

### 1964 Scoop
This is a patched version of the original *1964 Scoop* mod on NCT and CTS. It includes, alongside image patches (including some original images recovered by HelloLyndon), it also includes a new music player and other minor design improvements. Codes can be found [here](./mods/restored/1964Scoop_init.js) (Code 1) and [here](./mods/restored/1964Scoop_JacksonConnally.js) (Code 2). See example:
![1964Scoop](./images/1964Scoop.png)

### 1976Preach
This is a patched version of the original *1976Preach* mod on NCT, with the addition of the Udall and Jackson sides (from the original repo but not on NCT) and a brand new Glenn side, with fixed images and other minor design improvements. Codes can be found [here](./mods/restored/1976Preach_init.js) (Code 1) and [here](./mods/restored/1976Preach_ChurchCarter.js) (Code 2). See example:
![1976Preach](./images/1976Preach.png)

### 1993
This is a patched version of the original *1993* mod on NCT, with a new start screen and other improvements. Code can be found [here](./mods/restored/1993_init.js). See example:
![1993](./images/1993.png)

### 2000N
This is a patched version of the original *2000N* mod by DecstarG, with a music player and new design. Codes can be found [here](./mods/restored/2000N_init.js) (Code 1) and here (Code 2), for [Nunn](./mods/restored/2000N_NunnBreaux.js) and [Specter](./mods/restored/2000N_SpecterWeld.js). See example:
![2000N](./images/2000N.png)

### American Nihilism
This is a patched version of the original *American Nihilism* mod by chezburger, with a music player and slightly new design. Codes can be found [here](./mods/2012%20-%20American%20Nihilism_init.js) (Code 1) and [here](./mods/2012%20-%20American%20Nihilism_RomneyRubio.js) (Code 2). See example:
![American Nihilism](./images/americannihilism.png)

### But A Man
This is a patched version of the mod *But A Man* with some extra fixes for the mod, primarily readability improvements to the question/tooltip text and some optimizations. Codes can be found [here](./mods/1972%20-%20But%20A%20Man_init.js) (Code 1) and [here](./mods/1972%20-%20But%20A%20Man_HumphreyMuskie.js) (Code 2). See example:
![But A Man](./images/butaman.png)

### Our Revolution
This is a patched version with a couple of extra fixes for the mod, primarily in the economic mechanics, but also including some bug fixes, several optimizations, other UI changes, a brand new soundtrack and a revamped Game Stats design. Codes can be found [here](./mods/2024%20-%20Our%20Revolution_init.js) (Code 1) and [here](./mods/2024%20-%20Our%20Revolution_SandersHarris.js) (Code 2). See example:
![Our Revolution](./images/ourrevolution.jpeg)

### TCT.net: the very best of
This is a compilation of the mods seen in [thecampaigntrail.net](https://thecampaigntrail.net), extracted and compressed so that you are able to play several of its scenarios at once! Included here are 1996, 1984, 1980, 1972, 1964, 1956, 1940, 1932, 1908, 1892, 1888, 1884, 1876, 1872, 1828, 1800, and 1788. Included as well is a brief patch that should let issue effects for other candidates work on either side.

As of now, the 2008 and 2004 mods are not included due to their very minimal changes in comparison to their original counterparts (aside from image changes). They may be added in the future if there are significant changes.

Code 1 can be found [here](./mods/TCTdotnet_code1.js), and the Code 2 can be found [here](./mods/TCTdotnet_code2.min.js). Note that because of the size of the code 2, the version above is minified. If you wish to inspect the code 2 for other mods, or want to try your hand at importing the uncompressed file, it can be found [here](./mods/TCTdotnet_code2.js).

The alternative history scenarios on that same site (1968a and 1920a) can be found separately, with the Code 1 [here](./mods/TCTdotnet_althist_code1.js) and the Code 2 [here](./mods/TCTdotnet_althist_code2.js). (See minified versions [here](./mods/TCTdotnet_althist_code2.min.js)).

![TCT.net](./images/tctdotnet.png)

### Year Zero
This is a patched version of the mod *1976: Year Zero*, with some optimizations to the candidate loading screen + the music player, which will now fit on laptops and smaller screens. See code [here](./mods/1976%20-%20Year%20Zero_init.js). See example:
![Year Zero](./images/yearzero.png)

## Hidden & unmerged loader mods
These mods are either hidden in the CTS mod loader (and playable via direct link) or stored in the NCT/mod repositories without being on the main loaders.

| Mod name | Status | Description/notes | Codes/links |
| :--- | :--- | :--- | :--- |
| **1860 Alternate VPs** | Hidden on CTS | Hidden in the CTS mod loader, but available to play. | [Play Here](https://campaigntrailshowcase.com/campaign-trail/?modName=1860) |
| **1988b** | Hidden on CTS | The original viviankesandre mod, which later got a spiritual successor, [The Rainbow Trail](https://campaigntrailshowcase.com/campaign-trail/?modName=1988RB). Hidden in the CTS mod loader (though not the NCT loader), but available to play. | [Play Here](https://campaigntrailshowcase.com/campaign-trail/?modName=1988b) |
| **1992Redux** | Hidden on CTS | Martha's redux of the 1992 mod. Hidden in the CTS mod loader (though not the NCT loader), but available to play. | [Play Here](https://campaigntrailshowcase.com/campaign-trail/?modName=1992Redux) |
| **The Animal Trail** | Hidden on CTS | Hidden in the CTS mod loader, but available to play. | [Play Here](https://campaigntrailshowcase.com/campaign-trail/?modName=2024NAT) |
| **1844b** | Hidden on NCT | On the NCT repository, but not on the actual mod loader. Basically an alternate history version where John Tyler decided to stick through with an independent campaign. | [Code 1](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1844b_init.html) <br> [Code 2](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1844b_PolkDallas.html) |
| **1964 NI** | Hidden on NCT | On the NCT repository, but not on the actual mod loader. | [Code 1](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1964NI_init.html)<br>• [Code 2 (Johnson/Jackson)](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1964NI_JohnsonJackson.html) <br> [Ending](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1964NI_JohnsonJackson_ending.html)<br>• [Code 2 (Johnson/Muskie)](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1964NI_JohnsonMuskie.html) <br> [Ending](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1964NI_JohnsonMuskie_ending.html)<br>• [Code 2 (Nixon/Goldwater)](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1964NI_NixonGoldwater.html) <br> [Ending](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1964NI_NixonGoldwater_ending.html)<br>• [Code 2 (Nixon/Lodge)](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1964NI_NixonLodge.html) <br> [Ending](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/1964NI_NixonLodge_ending.html) |
| **1972 Democrats: If Not Now, When?** | Not on NCT | Released on August 1, 2026 and pushed to CTS on September 1, 2026; the NCT version is not yet on the loader, and is shown here for easier viewing of the codes. | [Code 1 (NCT)](https://raw.githubusercontent.com/yupperdoo/If-Not-Now-When/refs/heads/main/1972R-Init) <br> [Code 2 (NCT)](https://raw.githubusercontent.com/yupperdoo/If-Not-Now-When/refs/heads/main/1972R-Democrats) |

## Off-loader releases
These mods were formally released on the subreddit, Discord, or other platforms (such as The Community Trail), or had pull requests rejected from the main NCT/CTS mod loaders.

| Mod name | Status | Description/notes | Codes/links |
| :--- | :--- | :--- | :--- |
| **1860 Breckinridge** | Off-loader | Not to be confused with the [mod of same name](https://campaigntrailshowcase.com/campaign-trail/?modName=1860%20Breckinridge) on Campaign Trail Showcase. This version was released on the subreddit by u/Dry-Investigator1857, and includes some CSS patches/image fixes. | [Code 1](./mods/others/1860_init.js) <br> [Code 2](./mods/others/1860_BreckinridgeLane.js) |
| **1868: Reconvergence** | Off-loader | Made by u/AquaAppreciator1 (a Decstar alt), this was released on the subreddit, and reportedly made using AI. Only the Stevens/Sumner side is available. Also called **1868 Reconstruction**, this version includes some patches to work on CTS. | [Code 1](./mods/others/1868Reconvergence_init.js) <br> [Code 2](./mods/others/1868Reconvergence_StevensSumner.js) |
| **1916 Redux** | Off-loader | Released on the subreddit by General_Rise8708. Only the Wilson side is available. | [Code 1](./mods/others/1916%20Redux_init.js) <br> [Code 2 (Marshall)](./mods/others/1916%20Redux_WilsonMarshall.js) <br> [Code 2 (Baker)](./mods/others/1916%20Redux_WilsonBaker.js) |
| **1930 Weimar** | Off-loader | Released on the subreddit by Augenis. Only the Hitler side is available. This mod was never released on either New Campaign Trail or Campaign Trail Showcase for fears of having the site being unavailable for German players. This version is the latest version of the mod, as other alternative TCT sites have the original version with broken images. | [Code 1](./mods/others/1930%20-%20Weimar_init.js) <br> [Code 2](./mods/others/1930%20-%20Weimar_NSDAPHitler.js) |
| **1936 KX** | Off-loader | Made by Jimbo (WhatNameDidIUseAgain), mod based off of Kaiserredux. More of a proof of concept than a full-fledged mod. | [Code 1](./mods/others/1936KX_init.js) <br> [Code 2](./mods/others/1936KX_LandonKnox.js) |
| **1936 Red Flood** | Off-loader | Made by Apad1333, and based off the Hearts of Iron 4 mod of the same name. | [Code 1](./mods/others/1936%20RF_init.js) <br> [Code 2 (Moody)](./mods/others/1936%20RF_MoodyBarkley.js) <br> [Code 2 (Landon)](./mods/others/1936%20RF_CuttingLandon.js) |
| **1968: Go With Goldwater** | PR rejected | Originally released on The Community Trail by Beneficial-Material2 (u/Beneficial-Material2) and Petite Loutre, this version is a port of the mod with some improvements and enhancements, and seemingly built on top of *The Heir*'s code with an AI. It was not added to the CTS loaders, however, due to concerns about usage of AI in the mod's writing (an issue brought up in the original release). Both candidates are playable. | [Code 1](./mods/others/1968%20-%20Go%20Goldwater_init.js) <br> [Code 2](./mods/others/1968%20-%20Go%20Goldwater_GoldwaterE.%20Miller.js) |
| **1968 Nixon Redux - Pain and Suffering** | Off-loader | Reportedly made by Gardfeld and NotGeraldFord, with assistance from u/crusadersarecool2. This was released on November 16, 2026, and is seemingly a mod almost entirely made by AI, claiming to be inspired by mods such as *Hope* and *The Heir*. Only the Nixon/Agnew side is available. This version includes some patches to fix the broken background and the missing running mate descriptions. | [Code 1](./mods/others/1968%20Nixon%20Redux%20-%20Pain%20and%20Suffering_init.js) <br> [Code 2](./mods/others/1968%20Nixon%20Redux%20-%20Pain%20and%20Suffering_NixonAgnew.js) |
| **1972: Go With Goldwater** | PR rejected | The sequel to *1968: Go With Goldwater*, released on The Community Trail by Beneficial-Material2 (u/Beneficial-Material2) and Petite Loutre, and later ported to the format The Campaign Trail uses. Like its predecessor, it was seemingly built on top of *The Heir*'s code with an AI. It was not added to the CTS loaders, however, due to concerns about usage of AI in the mod's writing (an issue brought up in the original release). Both candidates are playable. | [Code 1](./mods/others/1972%20-%20Go%20Goldwater_init.js) <br> [Code 2](./mods/others/1972%20-%20Go%20Goldwater_ReaganTower.js) |
| **1976 Afton** | Off-loader | Released on November 2, 2023 by WhatNameDidIUseAgain (Jimbo). Not on any of the loaders, reportedly due to the negative attention it got from some members of the community. | [Code 1](./mods/others/1976AFTON_init.js) <br> [Code 2 (Connally)](./mods/others/1976AFTON_AftonConnally.js) <br> [Code 2 (Dole)](./mods/others/1976AFTON_AftonDole.js) |
| **2016 Trump/Kirk** | Off-loader | Released on the subreddit by JohnGRobertsJr. Pretty much the 2016 base scenario, but with Mark Kirk as his running mate. To play this, load the code 2 and boot up the default 2016 scenario. | [Code 2](./mods/others/2016_TrumpKirk.js) |
| **2024 Washington Governor** | Off-loader | Also called *Break the Streak* and made by ec2003, it was built on top of a "House of Cards 2016 mod" build by an unspecified AI. Only Reichert side is available. | [Code 1](./mods/others/2024%20-%20Washington%20Governor_init.js) <br> [Code 2](./mods/others/2024%20-%20Washington%20Governor_ReichertState%20GOP.js) |
| **2026 Clacton** | Off-loader | Released on the subreddit by Your_Local_Historian. | [Code 1](./mods/others/Clacton%20By-election_init.js) <br> [Code 2](./mods/others/Clacton%20By-election_BinfaceBinface.js) |
| **Hongkong ’97** | Off-loader | A port of the infamous Super Famicom game by astrohuncho. Not on any of the mod loaders, it served as a testing ground for his [bunnyhop](https://hunchonautilus.github.io/nct-mod-code-retrieval/bunnyhop/index.html) system. | [Code 1](./mods/others/1997HK_init.js) <br> [Code 2](./mods/others/1997HK_ChinPatten.js) |
| **The Apple Trail** | Off-loader | A demo, not in any of the mod loaders. Lets you play as Steve Jobs throughout the history of Apple. | [Code 1](./mods/others/1976_init.js) <br> [Code 2](./mods/others/1976_JobsApple_Computer_Company.js) |
| **The Heir** | PR stalled | A scenario where Donald Trump won re-election in 2020, made by Trystant (who made *1976: Good For Me*). Controversies involving some of its endings, a widespread usage of slurs, among other concerns with AI usage in the mod led to a mixed reaction overall. The versions listed here are the clean and uncut versions. | [Code 1 (Clean)](./mods/others/2020%20-%20The%20Heir%20(Clean)_init.js) <br> [Code 1 (Uncut)](./mods/others/2020%20-%20The%20Heir%20(Uncut)_init.js) <br> [Code 2 (Clean)](./mods/others/2020%20-%20The%20Heir%20(Clean)_TrumpPence.js) <br> [Code 2 (Uncut)](./mods/others/2020%20-%20The%20Heir%20(Uncut)_TrumpPence.js) |
| **Unburdened by What Has Been** | Off-loader | A mod released on April 1, 2025 by IjbolVeteran. This version includes some fixes and a new soundtrack. | [Code 1](./mods/others/2025%20to%202029_init.js) <br> [Code 2](./mods/others/2025%20to%202029_HarrisWalz.js) |

## Removed, withdrawn & recovered mods
These mods were released on either the subreddit [r/thecampaigntrail](https://www.reddit.com/r/thecampaigntrail), New Campaign Trail, or Campaign Trail Showcase, but were later removed, withdrawn, lost to dead links/hosts, or preserved as pre-edit/recovered versions.

| Mod name | Status | Description/notes | Codes/links |
| :--- | :--- | :--- | :--- |
| **1932 Irish Free State** | Recovered | A general election mod for the 1932 Irish Free State election, restored by [u/Revan0001](https://www.reddit.com/user/Revan0001). | [Code 1](./mods/others/1932%20Ireland_init.js) <br> [Code 2](./mods/others/1932%20Ireland_FaíldeValera.js) |
| **1956a** | Recovered | Virtually the same as the real *1956 Red* mod, except it has a 'fakeout' Knowland side made by astrohuncho. This was recovered by Metheguy. | [Code 1](./mods/others/1956a_init.js) <br> [Code 2](./mods/others/1956a_KnowlandLodge.js) |
| **1960 DtK** | Recovered | Per [the wiki](https://thewikitrail.miraheze.org/wiki/1960DTK), 1960 DtK (which stands for *Debate that Kills*) this mod takes place in an alternate timeline where a bomb kills both John F. Kennedy and Richard Nixon during a debate. Only the Johnson/Tawes side is playable; the other side is unplayable. This is a copy from [metheguy](https://github.com/metheguyTNCT), patched to fix a broken background and endings. | [Code 1](./mods/others/1960DtK_init.js) <br> [Code 2](./mods/others/1960DtK_JohnsonTawes.js) |
| **1995 Iraq** | Recovered | Similar to *2019 North Korea*, this mod was restored by [u/Revan0001](https://www.reddit.com/user/Revan0001). | [Code 1](./mods/others/1995%20-%20Iraq_init.js) <br> [Code 2](./mods/others/1995%20-%20Iraq_HusseinIDB.js) |
| **Bruce/Vice** | Withdrawn | The patched version of **Vice**, a Dick Cheney incumbency simulator, for Campaign Trail Showcase. This version includes extra songs not in the original patch, an option for a dyslexia-friendly font that is commented out in the original code, and an attempt at restoring the commented out Tom Daschle path. | [Code 1](./mods/others/2008%20-%20Vice_init.js) <br> [Code 2](./mods/others/2008%20-%20Vice_CheneyRumsfeld.js) |
| **2012: Razistorija** | Withdrawn | Based on Yugoslavian politics, this scenario features Milorad Dodik. The code here includes some performance improvements and fixes to an achievement, as the copy on the developers' side has since gone down. | [Code 1](./mods/others/2012%20-%20Razistorija_init.js) <br> [Code 2](./mods/others/2012%20-%20Razistorija_DodikMilanovic.js) |
| **2014: Coração Valente** | Removed | A scenario based off the 2014 Brazilian presidential election, with three playable candidates. This mod was removed from CTS due to its widespread use of AI in its writing. | [Code 1](./mods/others/2014%20-%20Coracao%20Valente_init.js) <br> [Code 2](./mods/others/2014%20-%20Coracao%20Valente_RousseffTemer.js) |
| **2022 JAIR** | Withdrawn | Based on Brazilian politics, this scenario features Jair Bolsonaro. This version includes some design, music player, CYOA, and broken image fixes. | [Code 1](./mods/others/2022JAIR_init.js) <br> [Code 2](./mods/others/2022JAIR_BolsonaroCommittee.js) |
| **2028: Smoke In The Air** | Withdrawn | J.D. Vance vs. "an 18-year-old genderfluid Deltarune fan [that] somehow got the nomination and convinced some random dude they shitposted with 3 years ago to join the ticket." | [Code 1](./mods/others/2028%20-%20Smoke%20In%20The%20Air_init.js) <br> [Code 2](./mods/others/2028%20-%20Smoke%20In%20The%20Air_ExeonPerson.js) |
| **2028 Redux (The American Crossroads)** | Withdrawn | Also known as 2028 Redux. Made by gamerdoglover, this is a Gavin Newsom vs J.D. Vance mod. It was withdrawn from the CTS mod loader for bug fixes, though it was not re-uploaded. This is a patched version that includes a fix to have the scenario map actually show up on the screen. | [Code 1](./mods/others/2028Redux_init.js) <br> [Code 2](./mods/others/2028Redux_NewsomWarnock.js) |
| **2076: A Steady Hand** | Withdrawn (later re-added) | Made by Libertas (u/Duck_Quacks), this mod was withdrawn from the CTS loader among controversies involving the content of its Further Reading tab and one of the endings, before being re-added later on. This is the original version of the mod with the restored further reading and patches made to it later on. | [Code 1](./mods/others/2073-2076_init.js) <br> [Code 2 (Rodney)](./mods/others/2073-2076_RodneyRichardson.js) <br> [Code 2 (Neville)](./mods/others/2073-2076_'Opposition'Nordeck.js) |

## Unreleased mods
These mods were unreleased for various reasons, but are still available here for preservation. Some of them may be incomplete or buggy, and may not work properly. If you are the creator or responsible for any of the content in these mods and would like it removed, please contact me so I can take it down.

| Mod name | Description/notes | Codes/links |
| :--- | :--- | :--- |
| **1804: Assassin's Creed** | Made by mefoo, never added to the loaders as the pull request to add it was closed. | [Code 1](./mods/others/1804%20-%20Assassin's%20Creed_init.js) <br> [Code 2](./mods/others/1804%20-%20Assassin's%20Creed_KenwayPinckney.js) |
| **1964 Midnight Redux** | The redux of the original [Midnight 1964](https://campaigntrailshowcase.com/campaign-trail/?modName=1964Midnight) mod. According to Metheguy, this version was uploaded on the original The Campaign Trail Discord server by Gardfeld. Only the Goldwater side is available, and seems incomplete, with the later half of the mod lacking any answer effects. | [Code 1](./mods/others/1964MidnightRedux_init.js) <br> [Code 2](./mods/others/1964MidnightRedux_GoldwaterMiller.js) |
| **DeanDemocracy '68** | A mod where James Dean, alive and well, runs for president in 1968. He faces off against the real-life candidates of that year, as well as a few other ones. Available running mates for Dean include Montgomery Clift, Robert Kennedy, Richard Daley, and Frank Sinatra. Running mates for Nixon are Spiro Agnew, Ronald Reagan, John Lindsay, and George Bush. Finally, George Wallace's running mates are Curtis LeMay, Ezra Taft Benson, and John Wayne. I might get back to this eventually now that I have the codes, but much of our progress on the question has been lost. | [Code 1](./mods/others/1968%20-%20DeanDemocracy_init.js) <br> [Code 2](./mods/others/1968%20-%20DeanDemocracy_DeanClift.js) |
| **1968 Midnight** | The third installation in the Midnight series and a sequel to [Midnight 1964](https://campaigntrailshowcase.com/campaign-trail/?modName=1964Midnight) and [Midnight 1965](https://www.newcampaigntrail.com/campaign-trail/?modName=Midnight%201965), this version was never fully complete, and the copies here are implied to have been released as part of a joke. The McGovern side is playable, however. Images and audio files were patched by Metheguy. | [Code 1](./mods/others/1968Midnight_init.js) <br> [Code 2](./mods/others/1968Midnight_McGovernWallace.js) |
| **1972 Viva Kennedy** | A short demo for the mod of same name, which ended up unreleased. Only the Reagan/Baker is available, and some images here were restored by HelloLyndon. | [Code 1](./mods/others/1972Viva_init.js) <br> [Code 2](./mods/others/1972Viva_ReaganBaker.js) |
| **2018 House** | Made by Decstar, is heavily unfinished, and may have served as a proof of concept. Only Dem side is working, questions are the base 2016 Hillary questions, and the map is also unfinished. | [Code 1](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/2018house_init.html) <br> [Code 2](https://raw.githubusercontent.com/newcampaigntrail/newcampaigntrail.github.io/refs/heads/main/static/mods/2018house.html) |
| **2024: Go Pat Go!** | What seems to be an early version of unreleased mod [2024: Go Pat Go!](https://www.reddit.com/r/thecampaigntrail/comments/1nrpoq1/mod_announcement_2024_go_pat_go/), circa October 2025. This version was erroneously uploaded to the NCT modmaker repo, and had to be restored to work here. Only Code 1 works, Code 2 is incomplete and broken. Very similar to **2024: Our Revolution**. | [Code 1](./mods/others/2024%20-%20Go%20Pat%20Go!_init.js) |
| **2024 Lithuania: "Patriots" and Partnerships** | The Dawn of Nemunas side of 2024LT. It was never completed due to three reasons: real-life matters, Žemaitaitis doing things quite differently compared to the vibe of the mod, and the developer, Augenis, being called up to the army. Quite unfinished. | [Code 1](./mods/others/2024LT_init.js) <br> [Code 2](./mods/others/2024LT_NAŽemaitaitis.js) |
| **2028: Soul of the Nation** | A Harris 2028 mod made by ciaclintonite (Mari). A Trump side was made but seemingly never released, though the Harris side is complete and available here. Minor CYOA patches have been included here, but the mod is otherwise the same as the last-available version. | [Code 1](./mods/others/2028%20-%20Soul%20of%20the%20Nation_init.js) <br> [Code 2](./mods/others/2028%20-%20Soul%20of%20the%20Nation_Harris_.js) |

----

# Useful modding tools

## Nina's CYOA guide
This is a guide for making CYOA questions, made by Nina. It includes tips and tricks for making good CYOA questions, as well as some common pitfalls to avoid. A copy of it is kept here for preservation as the original site it was hosted has since gone down. See [the guide here](./codes/cyoa/index.html).

## Other modding tools
| Tool name | Description | Link |
| :--- | :--- | :--- |
| **Jet's TCT Mod Tool** | A browser-based GUI code 1 and 2 editor, made by Jet Simon. Supports all code 2 features as well as custom mapping. | [Code 1](https://jetsimon.com/jets-code-one-tool/) <br> [Code 2](https://jetsimon.com/Jets-The-Campaign-Trail-Mod-Tool-Website/) |
| **SM's fork of Jet's TCT Mod Tool** | A fork of Jet's TCT Mod Tool with more features. | [Code 1](https://strawberrymaster.github.io/tct-mod-tool/code1.html) <br> [Code 2](https://strawberrymaster.github.io/tct-mod-tool/) |
| **zon2tct** | Made by munastronaut, it lets you create mods withn a single file with a hierarchical data structure. | [Open here](https://github.com/munastronaut/zon2tct) |
| **CampaignScript** | A tool that generates code 2 from a more simple text format. | [Open here](https://script.newcampaigntrail.com/) <br> [SM's fork](https://strawberrymaster.github.io/script/) |
| **OSEG Editor** | A mod creator and tool used to create mods for The Community Trail. | [Open here](https://jetsimon.com/open-source-election-game/#/editor) |
| **CTS Mod Box Tool** | A tool to help design the ModBox in CTS. | [Open here](https://jetsimon.com/cts-mod-box-tool/) |
| **Further Reading Wizard** | A tool to help design the further reading section of mods. | [Open here](https://hunchonautilus.github.io/nct-further-reading-wizard/) |

## Other useful links
- [Astrohuncho's New Campaign Trail](https://hxnchohxnch0.github.io/oldnewcampaigntrail/www.americanhistoryusa.com/campaign-trail/index.html), an older but retooled version of New Campaign Trail. You may be able to find older mods that are unavailable on both sites there
- [New Campaign Trail Mod Jam](https://nctmodjam.github.io/campaign-trail/index.html), which hosts mods made for the Mod Jam contests that aren't on either loaders

- [Tips for first-time coders coming from a first-time coder](https://www.reddit.com/r/thecampaigntrail/comments/1q2q1bs/tips_for_firsttime_coders_coming_from_a_firsttime/) by Old_Box_1317
- [Resources for Modders](https://www.reddit.com/r/thecampaigntrail/comments/13q178b/resources_for_modders/) by Calgar77
- [CYOA Guide](https://www.reddit.com/r/thecampaigntrail/comments/1pnmxzj/cyoa_guide/) by National7317
  - [Polling-based CYOA](https://www.reddit.com/r/thecampaigntrail/comments/14zg17w/guide_pollingbased_cyoa/) by Vilvilea
