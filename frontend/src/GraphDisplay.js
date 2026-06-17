import React from 'react';

const GraphDisplay = ({ data }) => {
    if (!data || data.length === 0) return <p>Aucun arc</p>;
    // Regrouper par origine
    const bySource = {};
    data.forEach(([from, to, val]) => {
        if (!bySource[from]) bySource[from] = [];
        bySource[from].push({ to, val });
    });
    return (
        <table className="small-table">
            <thead>
                <tr><th>De</th><th>Vers</th><th>Valeur</th></tr>
            </thead>
            <tbody>
                {Object.keys(bySource).sort().map(src => (
                    bySource[src].map((item, idx) => (
                        <tr key={`${src}-${item.to}-${idx}`}>
                            <td>{src}</td><td>{item.to}</td><td>{item.val}</td>
                        </tr>
                    ))
                ))}
            </tbody>
        </table>
    );
};

export default GraphDisplay;