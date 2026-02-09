import { useState, useEffect } from 'react';

// En üste sabitlenecek projeler (sırayla)
const PINNED_REPOS = ['iqtestgame', 'muhasebeuygulamasi'];

// Gizlenecek projeler (gösterilmeyecek) - KÜÇÜK HARFLE YAZIN!
const HIDDEN_REPOS = ['2drpggame', 'react', 'unity2d-actionrpg', 'medkalotomasyonsistemi'];

const useGithubRepos = (username) => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRepos = async () => {
      if (!username) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=30`
        );

        if (!response.ok) {
          throw new Error('GitHub API isteği başarısız oldu');
        }

        const data = await response.json();
        
        // Fork olmayan ve gizli olmayan projeleri filtrele
        const filteredRepos = data
          .filter(repo => !repo.fork)
          .filter(repo => !HIDDEN_REPOS.includes(repo.name.toLowerCase()))
          .map(repo => ({
            id: repo.id,
            title: repo.name,
            description: repo.description || 'Açıklama yok',
            image: null,
            technologies: [repo.language].filter(Boolean),
            githubUrl: repo.html_url,
            liveUrl: repo.homepage || null,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            updated: repo.updated_at,
            featured: PINNED_REPOS.includes(repo.name.toLowerCase()),
            pinned: PINNED_REPOS.includes(repo.name.toLowerCase()),
          }));

        // Pinned projeleri en üste çıkar
        const sortedRepos = filteredRepos.sort((a, b) => {
          const aIndex = PINNED_REPOS.indexOf(a.title.toLowerCase());
          const bIndex = PINNED_REPOS.indexOf(b.title.toLowerCase());
          
          if (a.pinned && b.pinned) {
            return aIndex - bIndex; // Pinned sıralamasına göre
          }
          if (a.pinned) return -1;
          if (b.pinned) return 1;
          return 0; // Diğerleri mevcut sırada kalsın
        });

        setRepos(sortedRepos.slice(0, 8)); // En fazla 8 proje göster
        setError(null);
      } catch (err) {
        setError(err.message);
        setRepos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, [username]);

  return { repos, loading, error };
};

export default useGithubRepos;

