function reportTopPerformers(minPerformance, players) {
    const filtered = players
        .map(player => {
            const parts = player.split(" - ");
            const name = parts[0];
            const goals = Number(parts[2]);
            const assists = Number(parts[3]);
            const performance = goals + assists;

            return { name, performance };
        })
        .filter(player => player.performance >= minPerformance);

    filtered
        .map(player => `${player.name}: ${player.performance}`)
        .forEach(line => console.log(line));

    const totalPerformance = filtered
        .map(player => player.performance)
        .reduce((sum, value) => sum + value, 0);

    console.log(`Tổng hiệu suất: ${totalPerformance}`);

    return totalPerformance;
}
