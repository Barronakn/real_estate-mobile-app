# Application Mobile - Location de Maisons (Expo + React Native)

Cette application permet de rechercher des maisons à louer, d’afficher des détails complets, de gérer des favoris, et de discuter avec les propriétaires via un chat. L’interface utilise `expo-router` et un menu d’onglets en bas.

## Architecture & Rôles

### `app/_layout.tsx`
Rôle: point d’entrée global de l’app.
- `SafeAreaProvider`: fournit les infos de safe area.
- `Stack`: conteneur de navigation racine.
- `AppProvider`: contexte global (favoris + toasts).
- `Toast`: affichage global des messages (succès/erreur/info).

### `app/(tabs)/_layout.tsx`
Rôle: configuration des onglets (menu bas).
- `Tabs`: navigation par onglets.
- `Ionicons`: icônes des tabs.
- `useSafeAreaInsets`: ajuste la hauteur/padding du menu.

### `app/(tabs)/index.tsx`
Rôle: écran d’accueil.
- Recherche + filtres (prix, chambres).
- Catégories avec images.
- Sections auto‑scroll: “Nos meilleurs propriétaires” + “Avis”.
- Pagination simple sur la liste de maisons.
- Skeletons de chargement.
- Navigation vers détails.

### `app/house/[id].tsx`
Rôle: fiche détaillée d’une maison.
- Galerie d’images + zoom.
- Détails complets (prix, métriques, description, équipements).
- Actions: contacter, signaler.

### `app/(tabs)/favorites.tsx`
Rôle: favoris.
- Liste des maisons favorites.
- Accès direct aux détails.
- Retrait rapide d’un favori.

### `app/(tabs)/messages.tsx`
Rôle: liste des conversations.
- Accès à un chat dédié par conversation.

### `app/messages/[id].tsx`
Rôle: chat.
- Historique des messages (mock).
- Envoi de message local (statique).
- Gestion du clavier.

### `app/(tabs)/profile.tsx`
Rôle: profil utilisateur.
- Photo de profil modifiable.
- Sécurité: mise à jour mot de passe + suppression compte.
- Statistiques et préférences.

### `app/auth/login.tsx` / `app/auth/register.tsx`
Rôle: pages d’authentification (mock).
- Formulaires + option Google.

### `app/data/houses.ts`
Rôle: données mockées.
- `HOUSES`: annonces + galerie d’images.
- `CATEGORIES`: catégories de recherche.

### `app/_context/AppContext.tsx`
Rôle: contexte global.
- Favoris.
- Toasts.

### `components/Toast.tsx`
Rôle: messages globaux (succès/erreur/info).

### `components/Skeleton.tsx`
Rôle: skeletons animés pour le chargement.

## Composants UI Utilisés

- `SafeAreaProvider`, `useSafeAreaInsets`: gestion de la safe area.
- `Tabs`, `Stack`: navigation.
- `FlatList`: listes performantes.
- `Pressable`: interactions.
- `Modal`: pickers + zoom image.
- `Image`, `ImageBackground`: visuels.
- `KeyboardAvoidingView`: gestion du clavier sur le chat.

## Dépendances Principales

- `expo`: runtime Expo.
- `expo-router`: navigation basée sur fichiers.
- `react-navigation` (tabs + native): navigation sous‑jacente.
- `react-native-safe-area-context`: safe area.
- `@expo/vector-icons`: icônes.
- `expo-image-picker`: upload photo de profil.

## Scripts

```bash
npm install
npx expo start
```

## Notes

- Le logo est un bloc texte `LM` (modifiable).
- Les données sont mockées dans `app/data/houses.ts`.
- L’upload d’avatar nécessite `expo-image-picker` installé.
