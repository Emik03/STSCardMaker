const defsFileInputElem = document.createElement("input")
defsFileInputElem.id = "defs-input"
defsFileInputElem.type = "file"
defsFileInputElem.accept = "application/json"
defsFileInputElem.onchange = () => handleChosenFile(defsFileInputElem.files)

const processDefsButton = document.createElement("button")
processDefsButton.id = "defs-button"
processDefsButton.disabled=true
processDefsButton.textContent = "Process Defs."
processDefsButton.onclick = () => loadDefs()

setTimeout(()=>{
  document.body.appendChild(defsFileInputElem)
  document.body.appendChild(processDefsButton)
}, 1111)

function handleChosenFile(files) {
  processDefsButton.disabled = !files[0]
}

function loadDefs() {
  const file = defsFileInputElem.files[0]

  if(!file)
    throw new Error("Tried to process no file!")

  const reader = new FileReader()
  reader.onload = ev => {
    processDefs(JSON.parse(ev.target.result))
  }

  reader.readAsText(file)
}

async function processDefs(defs) {
  // lol, said the scorpion
  TextArea.id("description")
  AddArt.id("art")
  EnergyInput.id("cost")
  NameInput.id("name")

  // lmao
  const descriptionElem = document.getElementById("description")
  const nameElem = document.getElementById("name")
  const costElem = document.getElementById("cost")
  const artElem = document.getElementById("art")
  let i = 0

  for (const [name, card] of Object.entries(defs)) {
    ToggleCardUpgrade(false)
    ButtonToggleUpgradeCard.state = false

    nameElem.value = name

    descriptionElem.value = card.Effect.join("\n")
    PreTextUpdate()

    const type = ({
      "Attack": Type.Attack,
      "Skill": Type.Skill,
      "Power": Type.Power,
      "Ticket": Type.Power,
      "\u0410\u0442\u0430\u043A\u0430": Type.Attack,
      "\u041D\u0430\u0432\u044B\u043A": Type.Skill,
      "\u0422\u0430\u043B\u0430\u043D\u0442": Type.Power,
    })[card.Type]
    ChangeType(type)

    if (type == null)
      throw new Error(`${name}: Invalid or missing Type`)

    const rarity = ({
      "Starter": Rarity.Starter,
      "Common": Rarity.Common,
      "Uncommon": Rarity.Uncommon,
      "Rare": Rarity.Rare,
      "Ticket": Rarity.Rare,
      "\u0411\u0438\u043B\u0435\u0442": Rarity.Rare,
      // "Last": Rarity.Last,
    })[card.Rarity]
    ChangeRarity(rarity)

    if (rarity == null)
      throw new Error(`${name}: Invalid or missing Rarity`)

    const costsStars = card.Stars !== "0";
    costElem.value = costsStars ? card.Stars : card.Energy

    ChangeColor(costsStars ? Color.Red : Color.Purple)
    //ChangeColor(costsStars ? Color.Red : Color.Green)

    if (card.Stars !== "0" && card.Energy !== "0")
      throw new Error(`${name}: Both Stars and Energy are non-zero`)

    const isCostHidden = ["Both", "Unupgraded"].includes(card.HideCost)
    ButtonToggleEnergy.state = !isCostHidden
    ToggleEnergy(!isCostHidden)

    const artName = `${i}.png`

	if (card.Rarity === "Ticket" || card.Rarity == "\u0411\u0438\u043B\u0435\u0442" || card.Type.match("[\u0400-\u04FF]")) {
		InputType.value(card.Rarity === "Ticket" || card.Rarity === "\u0411\u0438\u043B\u0435\u0442" ? card.Rarity : card.Type);
		changeCardFrame();
	}

    let waiting = true
    CardArt = loadImage(`/cart/${(card.Art ?? name)}.png`, () => waiting = false)

	while (waiting) {
		await sleep(10)
	}

	await sleep(100)
    CrawDownloadPng(i)

    // Upgraded
    ToggleCardUpgrade(true)
    ButtonToggleUpgradeCard.state = true

    const upgradedCost = costsStars
      ? card.UpgradedStars ?? card.Stars
      : card.UpgradedEnergy ?? card.Energy
    costElem.value = upgradedCost

    const isUpgradeCostHidden = ["Both", "Upgraded"].includes(card.HideCost)
    ButtonToggleEnergy.state = !isUpgradeCostHidden
    ToggleEnergy(!isUpgradeCostHidden)

    if (card.UpgradedEffect) {
      descriptionElem.value = card.UpgradedEffect.join("\n")
      PreTextUpdate()
    }

    CrawDownloadPng(i)
    i += 1
  }
}

const sleep = ms => new Promise(res => setTimeout(res, ms))

// function DrawArt() {
//   CanvasArt.image(CardArt,
//     ArtXPosition.value() + 265 / 2,
//     ArtYPosition.value() + 100,
//     265 * (SliderZoom.value() / 100),
//     ((CardArt.height * 265 ) / CardArt.width) * (SliderZoom.value() / 100)
//   );
// }

function CrawDownloadPng(i) {
  CanvasDownload.clear()
  CanvasDownloadWithBorder.clear()

  let downloadName = i ?? NameInput.value()
  downloadName += CurrentCard.IsUpgraded ? "+" : ""

  // updateArt()

  if (CurrentCard.HasBorder) {
    CanvasDownloadWithBorder.image(CurrentCardBorder, 0, 0)

    if (CurrentCard.IsGlowing)
      CanvasDownloadWithBorder.image(CanvasGlow, -2 , 0)

    // if (CardArt != null)
      CanvasDownloadWithBorder.image(CanvasArt, 60 - 2, 80)

    CanvasDownloadWithBorder.image(CanvasCard, 15 - 2, 20)
    CanvasDownloadWithBorder.save(downloadName + ".png")
  } else {
    CanvasDownload.image(CanvasCard, 0, 0)
    CanvasDownload.save(downloadName + ".png")
  }
}
