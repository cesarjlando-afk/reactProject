import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type Card = {
  emoji: string;
  revealed: boolean;
  matched: boolean;
};

const emojis = ["🍎", "🍎", "🍌", "🍌", "🍇", "🍇", "🍉", "🍉"];

export default function App() {
  const [cards, setCards] = useState<Card[]>(
    emojis
      .map((emoji) => ({ emoji, revealed: false, matched: false }))
      .sort(() => Math.random() - 0.5)
  );

  const [choice, setChoice] = useState<number[]>([]);

  function revealCard(index: number) {
    if (cards[index].revealed || cards[index].matched) return;

    const newCards = [...cards];
    newCards[index].revealed = true;
    setCards(newCards);

    if (choice.length === 0) {
      setChoice([index]);
    } else {
      const first = choice[0];
      const second = index;

      if (newCards[first].emoji === newCards[second].emoji) {
        // Encontrou par
        newCards[first].matched = true;
        newCards[second].matched = true;
        setCards([...newCards]);
      } else {
        // Não é par → esconder depois de 1s
        setTimeout(() => {
          newCards[first].revealed = false;
          newCards[second].revealed = false;
          setCards([...newCards]);
        }, 1000);
      }

      setChoice([]);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jogo da Memória</Text>

      <View style={styles.grid}>
        {cards.map((card, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => revealCard(index)}
          >
            <Text style={styles.cardText}>
              {card.revealed || card.matched ? card.emoji : "❓"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: 300,
    justifyContent: "center",
  },
  card: {
    width: 60,
    height: 60,
    backgroundColor: "#eee",
    margin: 5,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: {
    fontSize: 30,
  },
});
