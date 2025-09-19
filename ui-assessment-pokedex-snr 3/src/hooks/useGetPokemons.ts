import { useMemo } from 'react';
// I had to change this to get the app to run in my environemnt
import { useQuery } from '@apollo/client/react';
import gql from 'graphql-tag';

export type Pokemon = {
  id: string;
  name: string;
  number: number;
  types: string[];
  image: string;
  classification?: string;
  fleeRate?: number;
  maxCP?: number;
  maxHP?: number;
  resistant?: string[];
  weaknesses?: string[];
  height?: PokemonHeightWeight;
  weight?: PokemonHeightWeight;
};

export type PokemonHeightWeight = {
  maximum: string;
  minimum: string;
}

export type PokemonOption = {
  value: Pokemon['id'];
  label: Pokemon['name'];
};

export const GET_POKEMONS = gql`
  query pokemons($first: Int!) {
    pokemons(first: $first) {
      id
      number
      name
      types
      image
    }
  }
`;

export const useGetPokemons = () => {
  const { data, ...queryRes } = useQuery(GET_POKEMONS, {
    variables: {
      first: 151, // Keep hard coded
    },
  });

  const pokemons: Pokemon[] = useMemo(() => data?.pokemons || [], [data]);

  const pokemonOptions: PokemonOption[] = useMemo(
    () => pokemons.map((p: Pokemon) => ({ value: p.id, label: p.name })),
    [pokemons]
  );

  return {
    pokemons,
    pokemonOptions,
    ...queryRes,
  };
};
