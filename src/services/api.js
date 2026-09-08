import wordsData from '../data/wordsData.json';

const levelsMap = {};
wordsData.forEach(word => {
    if (!levelsMap[word.level]) {
        levelsMap[word.level] = { level_no: word.level };
    }
});
const allLevels = Object.values(levelsMap).sort((a, b) => a.level_no - b.level_no);

export const fetchLevels = async() => {
    return allLevels;
};

export const fetchWordsByLevel = async(levelId) => {
    return wordsData.filter(word => word.level === levelId);
};

export const fetchWordDetail = async(wordId) => {
    return wordsData.find(word => word.id === wordId) || null;
};

export const fetchAllWords = async() => {
    return wordsData;
};