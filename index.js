// Raw input data: shuffled story fragments with empty slots (undefined), duplicates, and missing IDs
const shuffledFragments = [
  { id: 15, text: "and, after a time, passed the place where the Hare was sleeping." },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 11, text: "and to make the Tortoise feel very deeply how ridiculous it was for him to try a race with a Hare," },
  { id: 7, text: "but for the fun of the thing he agreed." },
  { id: 19, text: "The Hare now ran his swiftest," },
  ,
  { id: 1, text: "A Hare was making fun of the Tortoise one day for being so slow." },
  { id: 14, text: "The Tortoise meanwhile kept going slowly but steadily," },
  { id: 9, text: "marked the distance and started the runners off." },
  ,
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 17, text: "and when at last he did wake up," },
  { id: 2, text: '"Do you ever get anywhere?" he asked with a mocking laugh.' },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 8, text: "So the Fox, who had consented to act as judge," },
  { id: 20, text: "but he could not overtake the Tortoise in time." },
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 6, text: "The Hare was much amused at the idea of running a race with the Tortoise," },
  ,
  { id: 13, text: "until the Tortoise should catch up." },
  { id: 10, text: "The Hare was soon far out of sight," },
  { id: 12, text: "he lay down beside the course to take a nap" },
  { id: 18, text: "the Tortoise was near the goal." },
];

// Step 1: Remove undefined/empty slots from the sparse array
const compactFragments = (fragments) => {
  const compacted = fragments.filter((item) => item !== undefined);
  if (compacted.length < fragments.length) {
    console.log("[COMPACTED] Removed undefined elements");
  }
  return compacted;
};

// Step 2: Sort fragments by ID in ascending order using custom Bubble Sort
const sortFragments = (items) => {
  const fragments = items.slice(); // Create a shallow copy to avoid mutating the original array
  for (let i = 0; i < fragments.length; i++) {
    for (let j = 0; j < fragments.length - 1 - i; j++) {
      if (fragments[j].id > fragments[j + 1].id) {
        let temp = fragments[j];
        fragments[j] = fragments[j + 1];
        fragments[j + 1] = temp;
      }
    }
  }
  return fragments;
};

// Step 3: Remove duplicate IDs while keeping only the first occurrence
const dedupeFragments = (sortedFragments) => {
  const result = [];
  let loggedId = null;

  sortedFragments.forEach((item) => {
    if (result.length === 0 || result[result.length - 1].id !== item.id) {
      result.push(item);
    } else {
      // Log each deduplicated ID only once
      if (loggedId !== item.id) {
        console.log("[DEDUPED] Duplicate fragment removed for id:", item.id);
        loggedId = item.id;
      }
    }
  });

  return result;
};

// Step 4: Fill missing ID gaps between min and max ID with placeholder objects
const fillMissingFragments = (sortedFragments) => {
  if (sortedFragments.length === 0) {
    return [];
  }

  let minId = sortedFragments[0].id;
  let maxId = sortedFragments[sortedFragments.length - 1].id;
  const result = [];

  for (let id = minId; id <= maxId; id++) {
    const existing = sortedFragments.find((item) => item.id === id);
    if (existing) {
      result.push(existing);
    } else {
      result.push({ id: id, text: "[...]" });
      console.log("[FILLED] Added placeholder for missing id:", id);
    }
  }

  return result;
};

// Step 5: Merge all fragment texts into a single newline-separated story
const assembleStory = (sortedFragments) => {
  return sortedFragments.map((item) => item.text).join("\n");
};

// --- Pipeline Execution ---
const compactedShuffledFragments = compactFragments(shuffledFragments);
const sortedFragments = sortFragments(compactedShuffledFragments);
const dedupedFragments = dedupeFragments(sortedFragments);
const filledFragments = fillMissingFragments(dedupedFragments);

console.log("\n--- Reconstructed Story ---\n");
console.log(assembleStory(filledFragments));