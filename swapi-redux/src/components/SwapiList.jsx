import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPeople } from '../store/swapiSlice';

const SwapiList = () => {
    const dispatch = useDispatch();
    const { people, loading, error } = useSelector(state => state.swapi);

    useEffect(() => {
        dispatch(fetchPeople());
    }, [dispatch]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <ul>
            {people.map(person => (
                <li key={person.name}>{person.name}</li>
            ))}
        </ul>
    );
};

export default SwapiList;
