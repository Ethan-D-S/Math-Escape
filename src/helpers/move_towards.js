export function moveTowards(person, destinationPosition, speed){
    let distanceToTravelX = destinationPosition.x - person.position.x;
    let distanceToTravelY = destinationPosition.y - person.position.y;

    // pythagorean theorem for dist to destination
    let distance = Math.sqrt(distanceToTravelX**2 + distanceToTravelY**2);

    if (distance <= speed){
        // if we're close to destination, snap to destination
        person.position.x = destinationPosition.x;
        person.position.y = destinationPosition.y;
    } else {
        // otherwise move by the specified speed in direction of destination
        let normalizedX = distanceToTravelX / distance;
        let normalizedY = distanceToTravelY / distance;

        person.position.x += normalizedX * speed;
        person.position.y += normalizedY * speed;

        // Recalculate remaining distance after each move
        distanceToTravelX = destinationPosition.x - person.position.x;
        distanceToTravelY = destinationPosition.y - person.position.y;
        distance = Math.sqrt(distanceToTravelX**2 + distanceToTravelY**2);
    }

    return distance;
}