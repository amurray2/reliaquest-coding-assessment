import { Modal } from '@mui/material';
import React, { memo, useCallback } from 'react'
import { createUseStyles } from 'react-jss';
import { useNavigate } from 'react-router-dom';
import { useGetPokemon } from 'src/hooks/useGetPokemon';
import { LoadingIcon } from '../../components';

interface PokemonDisplayProps {
    pkmnId: string;
    pkmnName: string;
}

export const PokemonDisplay = memo(({pkmnId, pkmnName }: PokemonDisplayProps) => {
  const classes = useStyles();
  const { pokemon, loading } = useGetPokemon(pkmnId, pkmnName);
  const navigate = useNavigate();

  const handleModalClose = useCallback(() => {
    navigate('/pokemon');
  }, []);

  console.log(pokemon, loading);
  
  return (
    <Modal
      open={true}
      onClose={handleModalClose}
    >
      <div className={classes.root}>
        {loading && <LoadingIcon height='60vh' />}
        {pokemon && 
          <div className={classes.pokemonDisplay}>
            <div className={classes.pokemonImageContainer}>
              <h2 className={classes.pokemonName}>{pokemon.name}</h2>
              <img src={pokemon.image} alt={pokemon.name} className={classes.pokemonImage} />
            </div>
            <div className={classes.pokemonInfo}>
              <p className={classes.pokemonAttribute}>Number: {pokemon.number}</p>
              <p className={classes.pokemonAttribute}>Types: {pokemon.types.join(', ')}</p>
              <p className={classes.pokemonAttribute}>Classification: {pokemon.classification}</p>
              <p className={classes.pokemonAttribute}>Flee Rate: {pokemon.fleeRate}%</p>
              <p className={classes.pokemonAttribute}>Max CP: {pokemon.maxCP}</p>
              <p className={classes.pokemonAttribute}>Max HP: {pokemon.maxHP}</p>
              <p className={classes.pokemonAttribute}>Height: {pokemon.height?.minimum} - {pokemon.height?.maximum}</p>
              <p className={classes.pokemonAttribute}>Weight: {pokemon.weight?.minimum} - {pokemon.weight?.maximum}</p>
              <p className={classes.pokemonAttribute}>Resistant: {pokemon.resistant?.join(', ')}</p>
              <p className={classes.pokemonAttribute}>Weakness: {pokemon.weaknesses?.join(', ')}</p>
            </div>
          </div>
        }
        {!pokemon && !loading ?
          <div className={classes.noPokemon}> 
            <h2 className={classes.noPokemonHeader}>Could not find pokemon</h2>
            <p>☹️</p>
          </div>
        : null}
      </div>
    </Modal>
  )
})

const useStyles = createUseStyles(
  {
    root: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '80vh',
      height: '60vh',
      backgroundColor: 'white',
      border: '2px solid #000',
      boxShadow: '24',
      p: '4',
      color: 'black'
    },
    pokemonDisplay: {
      display: 'flex',
      padding: '5px',
      borderRadius: '10px',
    },
      pokemonImageContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '20px',
    },
    pokemonImage: {
      maxWidth: '40vh',
      maxHeight: '50vh',
      objectFit: 'cover',
      marginRight: '20px',
      marginLeft: '10px'
    },
    pokemonInfo: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    pokemonName: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '10px',
      color: 'black'
    },
    pokemonAttribute: {
      fontSize: '18px',
      color: 'black',
      marginBottom: '3px',
    },
    noPokemon: {
      fontSize: '24px',
      marginTop: '200px',
      textAlign: 'center'
    },
    noPokemonHeader: {
      color: 'black'
    }
  },
  { name: 'PokemonDisplay' }
);
