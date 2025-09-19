import { useMemo } from 'react';
import { useQuery } from '@apollo/client/react';
import gql from 'graphql-tag';
import { Pokemon } from './useGetPokemons';

const GET_POKEMON = gql`
    query pokemon($id: String, $name: String){
        pokemon(id: $id, name: $name){
            id
            number
            name
            weight{
            minimum
            maximum
            }
            height{
            minimum
            maximum
            }
            classification
            types
            resistant
            weaknesses
            fleeRate
            maxCP
            maxHP
            image
        }
    }
`

export const useGetPokemon = (pkmnId: string, pkmnName: string) => {
    const { data, ...queryRes } = useQuery(GET_POKEMON,
        {
            variables: {
                id: pkmnId,
                name: pkmnName
            }
        }
    )

    const pokemon: Pokemon | undefined = useMemo(() => data?.pokemon || undefined, [data]);

    return {
        pokemon,
        ...queryRes
    }
}