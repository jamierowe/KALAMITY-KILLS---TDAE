import React from 'react';
import { 
  Music, 
  Youtube, 
  Play, 
  ShoppingBag, 
  Apple, 
  Disc, 
  Share2,
  ExternalLink
} from 'lucide-react';

export const ARTIST_NAME = "KALAMITY KILLS";
export const SONG_TITLE = "THESE DAYS ARE EVIL";

export const STREAMING_LINKS = [
  {
    name: "Spotify",
    icon: <Play className="w-5 h-5" />,
    url: "https://open.spotify.com/album/1NfqcbyGCV4t7MGfJPgKNs?si=BDVKsnnKTwmBG4obTEP20g", 
    color: "hover:bg-[#1DB954]"
  },
  {
    name: "Apple Music",
    icon: <Apple className="w-5 h-5" />,
    url: "https://music.apple.com/us/album/these-days-are-evil-single/1874717018", 
    color: "hover:bg-[#FA243C]"
  },
  {
    name: "YouTube Music",
    icon: <Youtube className="w-5 h-5" />,
    url: "https://music.youtube.com/playlist?list=OLAK5uy_m4B9iWGsfg_2CCaX1uglcq5WTU2BJ8luU&si=NLFBJ2J9znowciI-", 
    color: "hover:bg-[#FF0000]"
  },
  {
    name: "iTunes",
    icon: <Music className="w-5 h-5" />,
    url: "https://music.apple.com/us/album/these-days-are-evil/1874717018?i=1874717020", 
    color: "hover:bg-[#A35DDB]"
  },
  {
    name: "Amazon Music",
    icon: <ShoppingBag className="w-5 h-5" />,
    url: "https://amazon.com/music/player/albums/B0GLKNWFFM?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_erncfheaaAN4Gny2xAwpSVWxn", 
    color: "hover:bg-[#00A8E1]"
  },
  {
    name: "Pandora",
    icon: <Disc className="w-5 h-5" />,
    url: "https://www.pandora.com/artist/kalamity-kills/these-days-are-evil/these-days-are-evil/TRtfPdjx9KpXtn9?part=ug-desktop&corr=172680502312981357", 
    color: "hover:bg-[#00A0EE]"
  }
];

export const VIDEOS = [
  {
    title: "LYRIC VIDEO",
    youtubeId: "iOUfT3FG1P0" 
  },
  {
    title: "Cinematic Visualizer",
    youtubeId: "vV-VYWRYoTs" 
  }
];

export const LYRICS = [
  {
    type: "verse",
    lines: [
      "Pull the trigger in your brain",
      "Stand by for the revolution",
      "You will never be the same",
      "Pour out a shot of the new solution"
    ]
  },
  {
    type: "pre-chorus",
    lines: [
      "What are they selling today?",
      "Dopamine spikes with a side of designer pain",
      "We shame the family name",
      "Down on our knees chasing money and fame"
    ]
  },
  {
    type: "chorus",
    lines: [
      "Evil preys upon the mind",
      "When hope is on the line",
      "Lost in chaos, seeking light",
      "We crave the truth—they feed us lies",
      "These days are evil"
    ]
  },
  {
    type: "verse",
    lines: [
      "It’s cheap and easy to explain",
      "The lust for godless superstition",
      "Stick the needle in your vein",
      "Score another hit of screentime religion"
    ]
  },
  {
    type: "pre-chorus",
    lines: [
      "All actors to the stage",
      "The networks need more manufactured rage",
      "You better do as they say",
      "Or everything you love will be taken away"
    ]
  },
  {
    type: "chorus",
    lines: [
      "Evil preys upon the mind",
      "When hope is on the line",
      "Lost in chaos, seeking light",
      "We crave the truth—they feed us lies",
      "These days are evil",
      "Cities crumble, skies are aflame",
      "The end is near and we’re all to blame",
      "We are pawns in their cruel game",
      "These days are evil"
    ]
  },
  {
    type: "bridge",
    lines: [
      "We love our hate",
      "Hate breeds division",
      "We all burn in hell in someone else’s religion"
    ]
  },
  {
    type: "interlude",
    lines: [
      "It’s a battle for your senses, for control of your mind",
      "To tear down your defenses, and let the blind lead the blind"
    ]
  },
  {
    type: "chorus",
    lines: [
      "The cities crumble, skies are aflame",
      "The end is near and we’re all to blame",
      "We are pawns in their cruel game",
      "These days are evil"
    ]
  },
  {
    type: "outro",
    lines: [
      "No more hate",
      "No more division",
      "We all burn in hell in someone else’s religion"
    ]
  }
];