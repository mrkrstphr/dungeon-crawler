import { useGameState } from '../hooks/useGameState';
import { availableInventoryItems } from '../state';
import { Button } from './Button';
import { DividerHeader } from './DividerHeader';
import { Icon } from './Icon';

export function InventoryBar() {
  const gameState = useGameState();

  return (
    <>
      <DividerHeader title="Inventory" />

      <div className="flex justify-center gap-2 mb-4">
        {Array.from({ length: gameState.inventorySize }).map((_, index) => (
          <Button
            key={`inventory-item-${index}`}
            disabled={gameState.inventory.length <= index}
            size="sm"
            className="h-10 w-10"
          >
            {gameState.inventory[index] ? (
              <Icon
                type={
                  availableInventoryItems.find(
                    (item) => item.id === gameState.inventory[index],
                  )!.icon
                }
                className="size-5"
              />
            ) : null}
          </Button>
        ))}
      </div>
    </>
  );
}
