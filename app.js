const matchs = [
  {
    id: 1,
    equipe1: "FC KOORAWAVE",
    equipe2: "Raja Club",
    date: "15/03/2025",
    heure: "20:00",
    stade: "Stade Mohammed V",
    prix: { tribune: 200, virage: 100, pelouse: 50 },
  },
  {
    id: 2,
    equipe1: "FC KOORAWAVE",
    equipe2: "Wydad AC",
    date: "22/03/2025",
    heure: "18:00",
    stade: "Stade Mohammed V",
    prix: { tribune: 250, virage: 120, pelouse: 60 },
  },
  {
    id: 3,
    equipe1: "FC KOORAWAVE",
    equipe2: "AS FAR",
    date: "05/04/2025",
    heure: "21:00",
    stade: "Stade Mohammed V",
    prix: { tribune: 300, virage: 150, pelouse: 80 },
  },
  {
    id: 4,
    equipe1: "rokalo",
    equipe2: "so far",
    date: "05/04/2025",
    heure: "21:00",
    stade: "Stade Mohammed V",
    prix: { tribune: 300, virage: 150, pelouse: 80 },
  },
];

let totalBookings = 0;

document.addEventListener("DOMContentLoaded", () => {
  const matchContainer = document.getElementById("next-match-list");
  const matchSelect = document.getElementById("match-select");
  const bookingForm = document.getElementById("booking-form");
  const counterDisplay = document.getElementById("booking-total-counter");

  matchs.forEach((match) => {
    const matchCard = document.createElement("div");
    matchCard.className =
      "bg-white border-l-4 border-[#E74C3C] p-5 shadow-sm rounded-lg flex flex-col md:flex-row justify-between items-center gap-4 mb-4";

    matchCard.innerHTML = `
            <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-800">${match.equipe1} vs ${match.equipe2}</h3>
                <p class="text-sm text-gray-600">${formatMatchInfo(match)}</p>
                <div class="mt-2 text-xs font-semibold space-x-2">
                    <span class="bg-gray-100 px-2 py-1 rounded">Tribune: ${match.prix.tribune} DH</span>
                    <span class="bg-gray-100 px-2 py-1 rounded">Virage: ${match.prix.virage} DH</span>
                    <span class="bg-gray-100 px-2 py-1 rounded">Pelouse: ${match.prix.pelouse} DH</span>
                </div>
            </div>
            <button class="reserve-btn bg-[#27AE60] hover:bg-[#1E8449] text-white px-6 py-2 rounded font-bold transition" 
                    data-id="${match.id}">
                Réserver
            </button>
        `;

    matchContainer.appendChild(matchCard);
  });

  document.querySelectorAll(".reserve-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      const matchId = e.target.getAttribute("data-id");
      const selectedMatch = getMatchById(parseInt(matchId));

      if (selectedMatch) {
        const values = { 1: "raja", 2: "wydad", 3: "asfar" };
        matchSelect.value = values[matchId];

        bookingForm.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  bookingForm.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    totalBookings++;
    counterDisplay.textContent = totalBookings;
    console.log("Réservation réussie !");
  });
});

const getMatchById = (id) => matchs.find((match) => match.id === id);

const getMatchesSortedByPrice = (categorie) => {
  return [...matchs].sort((a, b) => a.prix[categorie] - b.prix[categorie]);
};

const getTotalRevenue = (reservations) => {
  return reservations.reduce((total, res) => {
    const match = getMatchById(res.matchId);
    const pricePerTicket = match ? match.prix[res.categorie] : 0;
    return total + pricePerTicket * res.nbTickets;
  }, 0);
};

const formatMatchInfo = (match) => {
  return `${match.equipe1} vs ${match.equipe2} — ${match.date} à ${match.heure} — ${match.stade}`;
};
