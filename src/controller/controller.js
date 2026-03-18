async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
  let random = Math.random();
  let result;

  switch (true) {
    case random < 0.33:
      result = "RETA";
      break;
    case random < 0.66:
      result = "CURVA";
      break;
    default:
      result = "CONFRONTO";
  }

  return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
  console.log(
    `${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${
      diceResult + attribute
    }`
  );
}

function applyConfrontResult(winner, loser) {
  if (loser.pontos > 0) {
    console.log(
      `${winner.nome} venceu o confronto! ${loser.nome} perdeu 1 ponto 🐢`
    );
    loser.pontos--;
    return;
  }

  console.log(
    `${winner.nome} venceu o confronto! ${loser.nome} não tem mais pontos para perder 🐢`
  );
}

async function playRaceEngine(character1, character2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`🏁 Rodada ${round}`);

    // sortear bloco
    let block = await getRandomBlock();
    console.log(`Bloco: ${block}`);

    // rolar os dados
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    //teste de habilidade
    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    if (block === "RETA") {
      totalTestSkill1 = diceResult1 + character1.velocidade;
      totalTestSkill2 = diceResult2 + character2.velocidade;

      await logRollResult(
        character1.nome,
        "velocidade",
        diceResult1,
        character1.velocidade
      );

      await logRollResult(
        character2.nome,
        "velocidade",
        diceResult2,
        character2.velocidade
      );
    }

    if (block === "CURVA") {
      totalTestSkill1 = diceResult1 + character1.manobrabilidade;
      totalTestSkill2 = diceResult2 + character2.manobrabilidade;

      await logRollResult(
        character1.nome,
        "manobrabilidade",
        diceResult1,
        character1.manobrabilidade
      );

      await logRollResult(
        character2.nome,
        "manobrabilidade",
        diceResult2,
        character2.manobrabilidade
      );
    }

    if (block === "CONFRONTO") {
      let powerResult1 = diceResult1 + character1.poder;
      let powerResult2 = diceResult2 + character2.poder;

      console.log(`${character1.nome} confrontou com ${character2.nome}! 🥊`);

      await logRollResult(
        character1.nome,
        "poder",
        diceResult1,
        character1.poder
      );

      await logRollResult(
        character2.nome,
        "poder",
        diceResult2,
        character2.poder
      );

      if (powerResult1 > powerResult2) {
        applyConfrontResult(character1, character2);
      } else if (powerResult2 > powerResult1) {
        applyConfrontResult(character2, character1);
      } else {
        console.log("Confronto empatado! Nenhum ponto foi perdido");
      }
    }

    // verificando o vencedor
    if (totalTestSkill1 > totalTestSkill2) {
      console.log(`${character1.nome} marcou um ponto!`);
      character1.pontos++;
    } else if (totalTestSkill2 > totalTestSkill1) {
      console.log(`${character2.nome} marcou um ponto!`);
      character2.pontos++;
    }else if (block !== "CONFRONTO") {
        console.log("Empate! Ninguém marcou ponto nessa rodada.");
    }

    console.log("-----------------------------");
  }
}

async function declareWinner(character1, character2) {
  console.log("Resultado final:");
  console.log(`${character1.nome}: ${character1.pontos} ponto(s)`);
  console.log(`${character2.nome}: ${character2.pontos} ponto(s)`);

  if (character1.pontos > character2.pontos)
    console.log(`\n${character1.nome} venceu a corrida! Parabéns! 🏆`);
  else if (character2.pontos > character1.pontos)
    console.log(`\n${character2.nome} venceu a corrida! Parabéns! 🏆`);
  else console.log("A corrida terminou em empate");
}

export async function startRace(player1, player2) {
    await playRaceEngine(player1, player2);
    await declareWinner(player1, player2);
}