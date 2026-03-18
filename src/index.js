import { selectPlayers } from "./controller/playerSelection.js";
import { startRace } from "./controller/controller.js";

async function main() {
	const { player1, player2 } = await selectPlayers();

	console.log("\n=== CORRIDA DEFINIDA ===");
	console.log(`Jogador 1: ${player1.nome}`);
	console.log(`Jogador 2: ${player2.nome}`);
	console.log(`🏁🚨 Corrida entre ${player1.nome} e ${player2.nome} começando...\n`);

    await startRace(player1, player2);
}

main().catch((error) => {
	console.error("Erro ao iniciar a corrida:", error);
	process.exit(1);
});
