import readline from "node:readline";
import characters from "../utils/characters.json" with { type: "json" };

function createPrompt() {
	const rl = readline.createInterface({
		input: process.stdin,
		output: process.stdout,
	});

	const ask = (question) =>
		new Promise((resolve) => {
			rl.question(question, resolve);
		});

	return { rl, ask };
}

function showCharacters() {
	console.log("\n=== PERSONAGENS DISPONIVEIS ===");

	characters.forEach((character, index) => {
		console.log(
			`${index + 1}. ${character.nome} | Vel: ${character.velocidade} | Man: ${character.manobrabilidade} | Pod: ${character.poder}`
		);
	});

	console.log("");
}

function parseChoice(value) {
	const selected = Number.parseInt(value, 10);

	if (Number.isNaN(selected)) {
		return null;
	}

	if (selected < 1 || selected > characters.length) {
		return null;
	}

	return selected - 1;
}

async function chooseCharacter(ask, label, blockedIndex = null) {
	while (true) {
		const answer = await ask(`${label} (digite o numero): `);
		const selectedIndex = parseChoice(answer.trim());

		if (selectedIndex === null) {
			console.log("Escolha invalida. Digite um numero da lista.");
			continue;
		}

		if (blockedIndex !== null && selectedIndex === blockedIndex) {
			console.log("Esse personagem ja foi escolhido. Escolha outro.");
			continue;
		}

		return selectedIndex;
	}
}

export async function selectPlayers() {
	const { rl, ask } = createPrompt();

	try {
		showCharacters();

		const player1Index = await chooseCharacter(ask, "Jogador 1");
		const player2Index = await chooseCharacter(ask, "Jogador 2", player1Index);

		const player1 = { ...characters[player1Index] };
		const player2 = { ...characters[player2Index] };

		return { player1, player2 };
	} finally {
		rl.close();
	}
}
