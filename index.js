// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2509-Honnah"; // Make sure to change this!
const API = BASE + COHORT;


let players = [];
let teams = [];
let selectedPlayer;


// STATE

async function getPlayers() {
  try {
    const response = await fetch(API + "/players");
    const result = await response.json();
    console.log(result);
    players = result.data.players;
    // this right above accessess the player obejct in the object 
    console.log(players);
    render()
    
  } catch (error) {
    console.error(error);
  }
  
}

async function getPlayer(id) {
  try {
    const response = await fetch(API + "/players/" + id);
    const result = await response.json();
    console.log(result);
    selectedPlayer = result.data.player;

    // HONNAH I DONT KNOW THE CODE ABOVE THIS player or players
    render();    
  } catch (e) {
    console.error(e);
    
  }


}

async function addPlayer(player) {
  console.log(player);
  try {
    await fetch(API + "/players/", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(player)
    });
    await getPlayers();
    
  } catch (error) {
    console.log(error);
  }

}

async function removePlayer(id) {
  try {
    await fetch(`${API}/players/${id}`, {
      method: "DELETE"
    });
    console.log("Deleting:", `${API}/players/${id}`)
    await getPlayers();
    
  } catch (error) {
    console.error(error);
  }
}

// COMPONENTS 

// player name that shows more details about the player when clicked 
function PlayerListItem(player) {
  const $li = document.createElement("li");
  
  $li.classList.add("selected");
  $li.innerHTML = `
  <img src=${player.imageUrl} alt="photo of ${player.name}" />
  <a href="#selected">${player.name}</a>
  
  `;

  $li.addEventListener("click", () => {

    getPlayer(player.id);
  });

  return $li;
}

// a list of names of all puppies 
function PlayerList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("lineup");

  const $players = players.map(PlayerListItem);
  $ul.replaceChildren(...$players);
  return $ul;
}






// new player form

function NewPuppyForm() {
  const $form = document.createElement("form");
  $form.innerHTML =`
  <label>
    Name
    <input name="name" required />
  </label>
  <label>
    Breed
    <input name="breed" required />
  </label>
  <label>
    Team
  <select id="dropdown" name="team" required>
    <option value="fluff">Fluff</option>
    <option value="ruff">Ruff</option>
  </select>
</label>
  <label>
    Status
  <select id="dropdown" name="status" required>
    <option value="bench">Bench</option>
    <option value="field">Field</option>
  </select>
</label>
   
<!-- <label>
  Image URL
  <input name="imageUrl" required />
</label> -->
<button>Invite a Puppy</button>
  `;

  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData($form);

console.log(data.get("breed"))

    addPlayer({
      name:data.get("name"),
      breed:data.get("breed"),
      teamId: data.get("team") === "ruff" ? 1 : 2,
      status:data.get("status"),
    
      // imageUrl:data.get("imageUrl")
    });
  });
  return $form;
}




function PlayerDetails(){
  console.log(selectedPlayer);
  if (!selectedPlayer) {
    const $p = document.createElement("p");
    $p.classList.add("player")
    $p.innerHTML =`
    <p>Please select a player to find out more details!</p>
    `
    return $p;
  }
const $puppy = document.createElement("section");
$puppy.innerHTML =`
<figure>
  <img id="large-photo" alt=${selectedPlayer.name} src=${selectedPlayer.imageUrl} />
</figure>
<h3>Name <span id="player-name">${selectedPlayer.name}</h3>
<h3>ID <span id="player-name">${selectedPlayer.id}</h3>
<h3>Breed <span id="player-name">${selectedPlayer.breed}</h3>
<h3>Team <span id="player-name">${
  selectedPlayer.team ? selectedPlayer.team.name : "No team assigned"
}</span></h3>
<h3>Status <span id="player-name">${selectedPlayer.status}</h3>
<button>Remove from roster</button>
`
const $delete = $puppy.querySelector("button");
$delete.addEventListener("click", () => {
  removePlayer(selectedPlayer.id)
});
return $puppy;

}








// RENDER
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
  <h1>Puppy Bowl</h1>
  <main>
    <section>
      <h2>Lineup</h2>
      <PlayerList></PlayerList>
      <h3>Invite a New Player</h3>
      <NewPuppyForm></NewPuppyForm>
    </section>
    <section id="selected">
      <h2>Puppy Details</h2>
      <PlayerDetails></PlayerDetails>
    </section>
  </main>
  `;
  $app.querySelector("PlayerList").replaceWith(PlayerList());
  $app.querySelector("NewPuppyForm").replaceWith(NewPuppyForm());
  $app.querySelector("PlayerDetails").replaceWith(PlayerDetails());
}

async function init() {
  await getPlayers()
  render();
}
init();