const moodData = {
  happy: {
    color: "#fff9c4", // Soft Yellow
    quote: "Keep smiling, it makes people wonder what you're up to."
  },
  sad: {
    color: "#bbdefb", // Light Blue
    quote: "It's okay to feel not okay."
  },
  angry: {
    color: "#ffcdd2", // Light Red
    quote: "Take a deep breath and let it go."
  },
  tired: {
    color: "#eceff1", // Pale Grey
    quote: "Rest if you must, but don’t quit."
  },
  excited: {
    color: "#e1bee7", // Light Purple
    quote: "Let your excitement be louder than your fears."
  }
};

const buttons = document.querySelectorAll("button[data-mood]");
const quoteBox = document.getElementById("quoteBox");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const mood = button.getAttribute("data-mood");
    const moodInfo = moodData[mood];
    document.body.style.backgroundColor = moodInfo.color;
    quoteBox.textContent = moodInfo.quote;
  });
});