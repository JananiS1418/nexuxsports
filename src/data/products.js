import batImage from '../assets/images/bat.jpg';
import ballImage from '../assets/images/ball.jpg';
import helmetImage from '../assets/images/helmet.jpg';
import championImage from '../assets/images/champion.jpg';
import nitrospikesImage from '../assets/images/nitrospikes.jpg';
import safehandgkImage from '../assets/images/safehandgk.jpg';
import gripballImage from '../assets/images/gripball.jpg';
import breakawayrimImage from '../assets/images/breakawayrim.jpg';
import aeropowerxtImage from '../assets/images/aeropowerxt.jpg';
import championshippackImage from '../assets/images/championshippack.jpg';
import apexSelect50Image from '../assets/images/apex select50.jpg';
import ironforce24kgImage from '../assets/images/ironforce24kg.jpg';
import flashcloudxImage from '../assets/images/flashcloudx.jpg';
import navigatorproImage from '../assets/images/navigatorpro.jpg';
import flighttouchImage from '../assets/images/flighttouch.jpg';
import matchunionImage from '../assets/images/matchunion.jpg';
import hydrovistaImage from '../assets/images/hydrovista.jpg';
import nexusgripmatImage from '../assets/images/nexusgripmat.jpg';

export const products = [
    // 1. Cricket
    {
        id: 'cricket-bat',
        name: 'Pro Series Bat',
        category: 'Cricket',
        price: '299.99',
        description: 'Grade 1 English Willow crafted for peak performance.',
        image: batImage,
        modelType: 'bat'
    },
    {
        id: 'cricket-ball',
        name: 'Elite Leather Ball',
        category: 'Cricket',
        price: '39.99',
        description: 'Hand-stitched premium leather for professional standard.',
        image: ballImage,
        modelType: 'ball'
    },
    {
        id: 'cricket-helmet',
        name: 'Guard Pro Helmet',
        category: 'Cricket',
        price: '89.99',
        description: 'High-impact protection with titanium grille.',
        image: helmetImage,
        modelType: 'helmet'
    },
    // 2. Football
    {
        id: 'match-football',
        name: 'Champion Flight',
        category: 'Football',
        price: '149.99',
        description: 'Official match ball with high-velocity aerodynamics.',
        image: championImage,
        modelType: 'ball'
    },
    {
        id: 'football-boots',
        name: 'Nitro Spikes',
        category: 'Football',
        price: '219.99',
        description: 'Lightweight speed boots for explosive acceleration.',
        image: nitrospikesImage,
        modelType: 'boots'
    },
    {
        id: 'football-gloves',
        name: 'SafeHand GK',
        category: 'Football',
        price: '64.99',
        description: 'Superior grip latex for championship goalkeepers.',
        image: safehandgkImage,
        modelType: 'gloves'
    },
    // 3. Basketball
    {
        id: 'pro-basketball',
        name: 'Elite Grip Ball',
        category: 'Basketball',
        price: '79.99',
        description: 'Advanced moisture-wicking technology for ultimate control.',
        image: gripballImage,
        modelType: 'ball'
    },
    {
        id: 'basketball-hoop',
        name: 'Breakaway Rim',
        category: 'Basketball',
        price: '599.99',
        description: 'Professional-grade portable hoop with glass backboard.',
        image: breakawayrimImage,
        modelType: 'hoop'
    },
    // 4. Tennis
    {
        id: 'tennis-racket',
        name: 'Aero Power XT',
        category: 'Tennis',
        price: '249.99',
        description: 'Graphite composite for maximum spin and surgical precision.',
        image: aeropowerxtImage,
        modelType: 'racket'
    },
    {
        id: 'pro-tennis-balls',
        name: 'Championship Pack',
        category: 'Tennis',
        price: '12.99',
        description: 'Standard extra-duty felt for all court types.',
        image: championshippackImage,
        modelType: 'ball'
    },
    // 5. Training/Gym
    {
        id: 'adjust-dumbbells',
        name: 'Apex Select 50',
        category: 'Training',
        price: '349.99',
        description: 'Quick-adjust mechanism from 5 to 50 lbs.',
        image: apexSelect50Image,
        modelType: 'dumbbells'
    },
    {
        id: 'power-kettlebell',
        name: 'Iron Force 24kg',
        category: 'Training',
        price: '89.99',
        description: 'Single-cast iron with textured powder-coat finish.',
        image: ironforce24kgImage,
        modelType: 'kettlebell'
    },
    // 6. Running/Fitness
    {
        id: 'speed-runners',
        name: 'Flash Cloud X',
        category: 'Running',
        price: '179.99',
        description: 'Triple-density cushioning for injury-free sprints.',
        image: flashcloudxImage,
        modelType: 'shoes'
    },
    {
        id: 'gps-sport-watch',
        name: 'Navigator Pro',
        category: 'Accessories',
        price: '399.99',
        description: 'Biometric tracking with 40-hour satellite battery.',
        image: navigatorproImage,
        modelType: 'watch'
    },
    // 7. Others
    {
        id: 'pro-volleyball',
        name: 'Flight Touch',
        category: 'Volleyball',
        price: '54.99',
        description: 'Microfiber surface for professional indoor tournaments.',
        image: flighttouchImage,
        modelType: 'ball'
    },
    {
        id: 'rugby-ball',
        name: 'Match Union',
        category: 'Rugby',
        price: '69.99',
        description: 'Elite grip technology for all-weather handling.',
        image: matchunionImage,
        modelType: 'rugbyBall'
    },
    {
        id: 'swim-goggles',
        name: 'Hydro Vista',
        category: 'Swimming',
        price: '45.00',
        description: 'Low-profile anti-fog lenses for competition.',
        image: hydrovistaImage,
        modelType: 'goggles'
    },
    {
        id: 'yoga-mat-elite',
        name: 'Nexus Grip Mat',
        category: 'Fitness',
        price: '110.00',
        description: '6mm ultra-grip sustainable rubber.',
        image: nexusgripmatImage,
        modelType: 'mat'
    }
];
