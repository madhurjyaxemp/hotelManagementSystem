const cardContainers = document.getElementsByClassName("card-container");

const info = [
  {
    icon: "i",
    title: "Occupancy",
    value: "65%",
    subText: "31 out of 48 rooms occupied",
  },
  {
    icon: "i",
    title: "Check-ins today",
    value: "9",
    subText: "4 guest still to arrive",
  },
  {
    icon: "i",
    title: "Check-outs today",
    value: "6",
    subText: "6 bilss pending",
  },
  {
    icon: "i",
    title: "Revenue today",
    value: "💲84,000",
    subText: "6 bilss pending",
  },
];

for (let i = 0; i < cardContainers.length; i++) {
  const icon = document.createElement("span");
  icon.innerText = info[i].icon;
  const cardDetails = document.createElement("div");
  cardDetails.className = "card-details";
  const title = document.createElement("p");
  title.textContent = info[i].title;
  const value = document.createElement("h1");
  value.textContent = info[i].value;
  const subText = document.createElement("p");
  subText.textContent = info[i].subText;
  cardDetails.append(title, value, subText);
  cardContainers[i].append(icon, cardDetails);
}
console.log(cardContainers[0]);
