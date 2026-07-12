import {ref} from 'vue';

interface Creature
{
    id: string;
    name: string;
    species: string;
    status: string;
    characteristics: string;
    weakness: string;
    located:string;
    hunted: number;
    imageURL: string;
    isUnique: boolean;
    isHidden: boolean;
}

export const useCreature = () => {
    const error = ref<string | null>(null);
    const loading = ref<boolean>(false);
    const products = ref<Creature[]>([]);
};