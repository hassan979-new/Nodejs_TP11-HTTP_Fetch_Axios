# React – Communication HTTP avec Fetch et Axios

## 📖 Description
Ce projet est une **application React** qui illustre la communication HTTP entre un **frontend** et un **backend**.  
Il compare l’utilisation de l’API **Fetch** et de la librairie **Axios** pour effectuer des requêtes HTTP basiques, avancées et avec upload de fichiers.  
Le projet inclut également un service d’authentification et une gestion du cache.

---

## 📂 Structure du projet
```
http-client-demo/
├── db.json
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── components/
│   │   ├── FetchDemo/
│   │   │   ├── FetchBasic.js
│   │   │   ├── FetchAdvanced.js
│   │   │   └── FetchUpload.js
│   │   ├── AxiosDemo/
│   │   │   ├── AxiosBasic.js
│   │   │   └── AxiosAdvanced.js
│   │   └── Auth/
│   │       └── Login.js
│   ├── hooks/
│   │   └── useFetch.js
│   ├── services/
│   │   ├── authService.js
│   │   ├── axiosInstance.js 
│   │   └── cacheService.js  
│   └── index.js
├── package.json
└── README.md
```


---

## ⚙️ Fonctionnalités

### 🌐 API Fetch
- **[Fetch Basique](ca://s?q=Fetch_basique)** : requêtes GET simples vers une API.  
- **[Fetch Avancé](ca://s?q=Fetch_avancé)** : gestion des erreurs, headers et requêtes POST.  
- **[Upload avec Fetch](ca://s?q=Upload_avec_Fetch)** : envoi de fichiers via `FormData`.  

### ⚡ Axios
- **[Axios Basique](ca://s?q=Axios_basique)** : requêtes GET/POST avec Axios.  
- **[Axios Avancé](ca://s?q=Axios_avancé)** : configuration d’une instance Axios, interceptors, gestion des erreurs.  

### 🔑 Authentification
- **[Login](ca://s?q=Authentification_Login)** avec Axios et gestion des tokens.  
- Stockage sécurisé des informations utilisateur.  

### 🛠️ Services
- **[authService](ca://s?q=Service_d_authentification)** : gestion des connexions/déconnexions.  
- **[axiosInstance](ca://s?q=Instance_Axios_configurée)** : configuration centralisée des requêtes.  
- **[cacheService](ca://s?q=Service_de_cache)** : optimisation des appels API.  

---

## 🖥️ Exemple d’exécution

https://github.com/user-attachments/assets/22512f9e-b629-4953-8209-8806cd5d7136

---
##💡 Concepts pratiqués
- Communication HTTP avec Fetch et Axios.

- Gestion des erreurs et des headers.

- Upload de fichiers avec FormData.

- Authentification et gestion des tokens.

- Création de hooks personnalisés pour simplifier les appels API.

- Mise en place de services pour centraliser la logique.

## 🧑‍💻 Auteur
- 👤 Agouram Hassan  
- ⚛️ Développement React
- 🎓 Instructor : Mr. LACHGAR  
- 📅 23 Mai 2026
