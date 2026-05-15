# React Debugging Project

## Objectif
Déboguer une application React contenant des composants avec props et state.

## Outil utilisé
React Developer Tools (inspection des composants, props et state).

## Problème
Le composant `UserCard` recevait une prop `user` manquante, ce qui causait une erreur :
Cannot read properties of undefined.

## Solution
Ajout de la prop manquante :
```jsx
<UserCard user={user} />