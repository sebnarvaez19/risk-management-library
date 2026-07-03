import { ActionIcon, Tooltip } from "@mantine/core";
import { HomeOutlined } from "@mui/icons-material";
import { useMapContainer as defaultUseMapContainer } from "../../../store/useMapContainer";

interface HomeButtonProps {
  useMapStore?: any;
  defaultCenter?: [number, number];
}

export const HomeButton = ({
  useMapStore = defaultUseMapContainer,
  defaultCenter = [10.6769886733, -74.9652266742]
}: HomeButtonProps) => {
  const setCenter = useMapStore((state: any) => state.setCenter);
  const setIsProgrammaticMove = useMapStore((state: any) => state.setIsProgrammaticMove);
  const setShouldAnimate = useMapStore((state: any) => state.setShouldAnimate);

  function onClick(): void {
    setIsProgrammaticMove(true);
    setShouldAnimate(true);
    setCenter(defaultCenter);
    setTimeout(() => {
      setIsProgrammaticMove(false);
      setShouldAnimate(false);
    }, 1000);
  }

  return (
    <Tooltip label="Restablecer vista" position="right" withArrow style={{ zIndex: 10000 }}>
      <ActionIcon size={36} variant="default" onClick={onClick} aria-label="home-button" bdrs={"xl"}>
        <HomeOutlined />
      </ActionIcon>
    </Tooltip>
  );
};
