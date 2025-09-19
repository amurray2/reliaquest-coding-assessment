import React, { ChangeEvent, useState } from 'react';
import { createUseStyles } from 'react-jss';
import { Pokemon, useGetPokemons } from '../../hooks/useGetPokemons';
import { useParams, useNavigate } from 'react-router-dom';
import { LoadingIcon, PokemonDisplay } from '../../components';

export const PokemonList = () => {
  const classes = useStyles();
  const { pokemons, loading, pokemonOptions } = useGetPokemons();
  
  // state
  const [ searchValue, setSearchValue ] = useState<string>('');

  // react-router
  const navigate = useNavigate();
  const { pkmName } = useParams();

  const handlePkmnClick = (pkmnName: string) => {
    navigate(`/pokemon/${pkmnName.toLowerCase()}`);
  }

  const handleFilterChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  }

  const filteredPkms: Pokemon[] = pokemons.filter((pkm) => (
    pkm.name.toLowerCase().includes(searchValue.toLowerCase()) || 
    // I felt like a user might also want to search by a pkms types
    pkm.types.some((type) => type.toLowerCase().includes(searchValue.toLowerCase()))
  ))

  const pkmId = pokemonOptions.find((pkmn) => pkmn.label.toLowerCase() === pkmName?.toLowerCase())?.value;

  return (
    <div className={classes.root}>
        <input type="text" className={classes.inputField} placeholder="Search..." disabled={loading} onChange={handleFilterChange} />
        {loading && <LoadingIcon height='90vh' />}
        <div className={classes.cardContainer}>
          {filteredPkms.map((pkmn) => (
            <div key={pkmn.id} className={classes.card} onClick={() => handlePkmnClick(pkmn.name)}>
              <div className={classes.cardImageFrame}>
                <img className={classes.cardImage} src={pkmn.image} alt={`${pkmn.name}-image`} />
              </div>
              <div className={classes.cartContent}>
                <h2 className={classes.cardTitle}>{pkmn.name}</h2>
                <p>{`#${pkmn.number}`}</p>
                <ul className={classes.cardAttributes}>
                  {pkmn.types.map((type) => {
                    return (<li key={type} className={classes.chip}>{type}</li>)
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>
        {pkmId && pkmName ?       
          <PokemonDisplay pkmnId={pkmId} pkmnName={pkmName} /> :
          null
        }

    </div>
  );
};

const useStyles = createUseStyles(
  {
    root: {
      width: '100%',
      padding: '32px',
      boxSizing: 'border-box',
    },
    inputField: {
      width: '50%',
      minWidth: '450px',
      height: '30px',
      padding: '10px',
      border: '1px solid #28364eff',
      borderRadius: '10px',
      fontSize: '16px',
      color: 'white',
      backgroundColor: '#1c2b47ff',
      '&:focus': {
        outline: 'none',
        border: '1px solid #1b4188ff',
        boxShadow: '0 0 10px #193b79ff'
      },
      '&::placeholder': {
        color: '#d6dae2ff'
      }
    },
    cardContainer: {
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      textAlign: 'center'
    },
    card: {
      minWidth: '220px',
      width: '17%',
      height: '400px',
      borderRadius: '10px',
      boxShadow: '0 0 10px #1f3358ff',
      margin: '20px',
      '&:hover': {
        backgroundColor: '#151f31ff',
        boxShadow: '0 0 20px #1b4188ff',
        cursor: 'pointer'
      }
    },
    cardImageFrame: {
      marginTop: '10px',
      width: '80%',
      height: '55%',
      backgroundColor: 'white',
      borderRadius: '10px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    cardImage: {
      maxHeight: '200px',
      maxWidth: '95%',
      objectFit: 'cover',
      height: 'auto'
    },
    cartContent: {
      padding: '20px',
    },
    cardTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '10px',
    },
    cardId: {
      fontSize: '16px',
      color: '#666',
      marginBottom: '20px'
    },
    cardAttributes: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    chip: {
      backgroundColor: '#4c4b86ff',
      borderRadius: '10px',
      padding: '5px 10px',
      margin: '5px',
      display: 'inline-block',
      fontSize: '14px',
      border: '1px solid #343457ff'
    }
  },
  { name: 'PokemonList' }
);
