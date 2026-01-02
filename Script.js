let money = 150;
let day = 1;
let skills = [];

const game = document.getElementById("game");
const options = document.getElementById("options");

/* ---------- UI HELPERS ---------- */
function updateUI(text) {
  game.innerHTML = `<div class="bubble">${text}</div>`;
}

function clearOptions() {
  options.innerHTML = "";
}

function addOption(text, callback) {
  const btn = document.createElement("button");
  btn.innerText = text;
  btn.onclick = callback;
  options.appendChild(btn);
}

/* ---------- INTRO ---------- */
function startGame() {
  updateUI(`
    👋 <b>Hello buddy!</b><br>
    Welcome to <b>Gali to Nation: The Money Journey</b><br><br>
    💰 Your mummy gives you <b>₹150</b> as pocket money.<br>
    📅 This journey will run for <b>7 days</b>.<br><br>
    🚀 Ready?
  `);

  clearOptions();
  addOption("Start Day 1 ➡️", dayMenu);
}

/* ---------- DAY MENU ---------- */
function dayMenu() {
  if (day > 7) {
    updateUI(`🏁 Journey finished!<br>Final money: ₹${money}`);
    clearOptions();
    return;
  }

  updateUI(`
    📅 <b>DAY ${day}</b><br>
    💰 Current Money: ₹${money}<br><br>
    Where do you want to spend?
  `);

  clearOptions();
  addOption("💾 Save", saveMoney);
  addOption("👫 Spend on Friends", spendOnFriends);
  addOption("🧠 Learn Skill", skillFlow);
  addOption("🤝 Help a Friend", helpFriend);
}

/* ---------- SAVE ---------- */
function saveMoney() {
  updateUI("✅ Good decision bro! Saving builds your future 💪");
  nextDay();
}

/* ---------- SKILL FLOW ---------- */
function skillFlow() {
  if (money < 20) {
    updateUI("❌ You don’t have enough money to learn a skill.");
    backButton();
    return;
  }

  updateUI(`
    🧑‍💻 <b>Meet Kareem</b><br>
    Owner of <b>AR Software Hub</b><br><br>
    “Hey buddy! What do you want to learn?”
  `);

  clearOptions();
  addOption("💻 C++ Basics (₹20)", () => buySkill("C++", 20));
  addOption("📊 MS Excel (₹25)", () => buySkill("Excel", 25));
  addOption("⬅️ Back", dayMenu);
}

function buySkill(skill, cost) {
  if (skills.includes(skill)) {
    updateUI(`😄 You already know ${skill}!`);
  } else if (money >= cost) {
    skills.push(skill);
    money -= cost;
    updateUI(`🎉 ${skill} added to your skills!`);
  } else {
    updateUI("❌ Not enough money.");
  }
  nextDay();
}

/* ---------- HELP FRIEND ---------- */
function helpFriend() {
  updateUI(`
    🤕 <b>Your friend Nitesh needs help</b><br>
    He needs ₹50 for medical treatment.
  `);

  clearOptions();
  addOption("🩸 Donate Blood (+₹30)", () => {
    money += 30;
    updateUI("❤️ Respect! You donated blood and earned ₹30.");
    nextDay();
  });

  addOption("💵 Give ₹50", () => {
    if (money >= 50) {
      money -= 50;
      updateUI("🙏 You helped your friend financially.");
    } else {
      updateUI("❌ You don’t have enough money.");
    }
    nextDay();
  });

  addOption("⬅️ Back", dayMenu);
}

/* ---------- SPEND ON FRIENDS ---------- */
function spendOnFriends() {
  updateUI(`
    🏖️ Picnic time at Juhu Beach!<br>
    What will you do?
  `);

  clearOptions();
  addOption("💼 Earn using skills", () => {
    if (skills.length === 0) {
      updateUI("😬 You have no skills to earn yet.");
    } else {
      money += skills.length * 10;
      updateUI(`💸 You used your skills and earned ₹${skills.length * 10}`);
    }
    nextDay();
  });

  addOption("🍔 Just spend ₹50", () => {
    if (money >= 50) {
      money -= 50;
      updateUI("😅 Fun day! But remember: skills > spending.");
    } else {
      updateUI("❌ Not enough money.");
    }
    nextDay();
  });
}

/* ---------- DAY END ---------- */
function nextDay() {
  clearOptions();
  addOption("➡️ Next Day", () => {
    day++;
    dayMenu();
  });
}

function backButton() {
  clearOptions();
  addOption("⬅️ Back", dayMenu);
}

/* ---------- START ---------- */
startGame();
