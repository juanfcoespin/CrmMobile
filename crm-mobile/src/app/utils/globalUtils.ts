export class GlobalUtils {
    public static sleep(tiempoEnMiliseg: number): Promise<void> {

        return new Promise(resolve => setTimeout(resolve, tiempoEnMiliseg));
    }
}
