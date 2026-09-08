import { useState, useEffect, useCallback } from 'react';
import { fetchLevels, fetchWordsByLevel, fetchWordDetail, fetchAllWords } from '../services/api';

export const useVocabulary = () => {
    const [levels, setLevels] = useState([]);
    const [words, setWords] = useState([]);
    const [allWords, setAllWords] = useState([]);
    const [selectedLevel, setSelectedLevel] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedWord, setSelectedWord] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [savedWords, setSavedWords] = useState(JSON.parse(localStorage.getItem('savedWords')) || []);

    const loadLevels = useCallback(async() => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchLevels();
            setLevels(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadWordsByLevel = useCallback(async(levelId) => {
        setLoading(true);
        setError(null);
        setSelectedLevel(levelId);
        try {
            const data = await fetchWordsByLevel(levelId);
            setWords(data);
        } catch (err) {
            setError(err.message);
            setWords([]);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadAllWords = useCallback(async() => {
        try {
            const data = await fetchAllWords();
            setAllWords(data);
        } catch (err) {
            console.error('Error loading all words:', err);
        }
    }, []);

    const openWordDetail = useCallback(async(wordId) => {
        setModalOpen(true);
        setLoading(true);
        try {
            const data = await fetchWordDetail(wordId);
            setSelectedWord(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    const closeModal = useCallback(() => {
        setModalOpen(false);
        setSelectedWord(null);
    }, []);

    const saveWord = useCallback((word) => {
        setSavedWords(prev => {
            if (prev.find(w => w.id === word.id)) return prev;
            const newSaved = [...prev, word];
            localStorage.setItem('savedWords', JSON.stringify(newSaved));
            return newSaved;
        });
    }, []);

    const removeSavedWord = useCallback((wordId) => {
        setSavedWords(prev => {
            const newSaved = prev.filter(w => w.id !== wordId);
            localStorage.setItem('savedWords', JSON.stringify(newSaved));
            return newSaved;
        });
    }, []);

    const searchWords = useCallback((searchTerm) => {
        if (!searchTerm.trim()) return allWords;
        const term = searchTerm.toLowerCase();
        return allWords.filter(word =>
            (word.word && word.word.toLowerCase().includes(term)) ||
            (word.meaning && word.meaning.toLowerCase().includes(term)) ||
            (word.pronunciation && word.pronunciation.toLowerCase().includes(term))
        );
    }, [allWords]);

    useEffect(() => {
        loadLevels();
        loadAllWords();
    }, [loadLevels, loadAllWords]);

    return {
        levels,
        words,
        allWords,
        selectedLevel,
        loading,
        error,
        selectedWord,
        modalOpen,
        savedWords,
        loadLevels,
        loadWordsByLevel,
        loadAllWords,
        openWordDetail,
        closeModal,
        saveWord,
        removeSavedWord,
        searchWords,
    };
};