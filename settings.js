/* Site switches. Edit this file on github.com (pencil icon), change a value, then "Commit changes".
   The live site updates in about a minute. */
window.SITE = {
  // The old, playful portfolio at andreamerella.com/classic/
  // true  = online, linked as "Playground" in the footer
  // false = switched off: the link disappears and /classic/ sends people to the homepage
  classic: true,

  // The contact box sends to hello@andreamerella.com by itself (via FormSubmit).
  // The very first message sends an "Activate form" email there: click it once.
  // Optional: another form service address (e.g. https://formspree.io/f/xxxxxxx).
  formEndpoint: "",

  // Web3Forms access key: messages from the contact box arrive in your inbox,
  // straight from the site. Get a free key at web3forms.com (enter the email you
  // want messages sent to), paste it between the quotes. Takes priority over formEndpoint.
  web3formsKey: "",

  // Your own tracks for the record player (files go in the /music folder).
  // When this list has tracks, the site plays them itself (works on phones,
  // and the visuals react to the music). Empty = your SoundCloud is used.
  // Example: { title: "Glass", file: "music/glass.mp3" },
  tracks: [
  ]
};
