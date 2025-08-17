import Gainer1 from '../../../assets/svg/gainer1.svg';
import Gainer2 from '../../../assets/svg/gainer2.svg';
import Gainer3 from '../../../assets/svg/gainer3.svg';
import Gainer4 from '../../../assets/svg/gainer4.svg';
import Gainer5 from '../../../assets/svg/gainer5.svg';

export interface Gainer {
    id: number;
    Icon: any;
    name: string;
    subText: string;
    max: string;
    min: string;
}

export const data: Gainer[] = [
    {
        id: 1,
        Icon: Gainer1,
        name: 'Matic',
        subText: 'Matic',
        max: '$1.052',
        min: '+125.5%'
    },
    {
        id: 2,
        Icon: Gainer2,
        name: 'Binance coin',
        subText: 'Binance',
        max: '$250.025',
        min: '+2.5%'
    },
    {
        id: 3,
        Icon: Gainer3,
        name: 'ETH',
        subText: 'ETHEREUM',
        max: '$1281.3021',
        min: '+120.5%'
    },
    {
        id: 4,
        Icon: Gainer4,
        name: 'USDC',
        subText: 'USDC',
        max: '$1281.3021',
        min: '+120.5%'
    },
    {
        id: 5,
        Icon: Gainer5,
        name: 'USDT',
        subText: 'USDT',
        max: '$1.02',
        min: '+29.5%'
    },
]