import {
  ImageList,
  ImageListItem,
  ImageListItemBar,
  IconButton,
} from "@mui/material";
import adpLogo from "./assets/ADP_Logo.jpg";
import apogeeLogo from "./assets/Apogee_Engineering.jpg";

export const CompanyDisplay = () => {
  /**
   * TODO: When the image is clicked, make the background fade and the image transition from its position to the top left of the screen
   * Then, it should display my day to day duties, title, years worked, positon, etc
   */

  const images = [
    {
      img: adpLogo,
      title: "ADP",
    },
    {
      img: apogeeLogo,
      title: "Apogee",
    },
  ];

  const logImageName = (name) => {
    console.log(name);
  };

  return (
    <ImageList
      sx={{
        height: 500,
        width: 450,
        transform: "translateZ(0)",
      }}
      rowHeight={200}
      gap={1}
    >
      {images.map((image) => {
        return (
          <ImageListItem key={image.img} cols={1} rows={1}>
            <img
              src={image.img}
              alt={image.title}
              loading={"lazy"}
              onClick={() => logImageName(image.title)}
            />
            <ImageListItemBar
              sx={{
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, " +
                  "rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)",
              }}
              title={image.title}
              position="top"
            />
          </ImageListItem>
        );
      })}
    </ImageList>
  );
};
